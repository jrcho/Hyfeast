# V.7 Acoustic Solid Element and HydroStaticPressure Loads

The input files are in `Examples/V.7 Acoustic Solid Element/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.7.1 Impulsive Natural Frequencies in a Rigid Rectangular Tank

For a rigid rectangular tank containing a compressible fluid with length $L_{x}$, width $L_{y}$, and height $H$, where the top surface is subject to a zero-pressure condition and all other surfaces are subject to a zero-flux condition, the following eigenvalues can be derived analytically.


$$
\begin{array}{r}
\omega_{lmn} = c\sqrt{\alpha_{l}^{2} + \beta_{m}^{2} + \gamma_{n}^{2}}\tag{V.7.1}
\end{array}
$$

where

$c$ is the acoustic wave velocity, $1480\,\mathrm{m/s}$ for the water in this example. The frequency is $f=\omega/(2\pi)$.

$\alpha_{l} = \frac{l\pi}{L_{x}},\ \beta_{m} = \frac{m\pi}{L_{y}},\gamma_{n} = \frac{(2n - 1)\pi}{2H}$

$l,m = 0,1,2,\ldots,\ \ n = 1,2,\ldots$

For a rectangular water tank with dimensions of $40\,\mathrm{m}$ (length), $30\,\mathrm{m}$ (width), and $20\,\mathrm{m}$ (height), the natural frequencies of five three-dimensional meshes were compared with the analytical solution. The numerical values in Tables V.7.1 through V.7.4 were recomputed with hfAnalyzer using the inputs listed below. Each column is sorted by increasing natural frequency. Mesh-dependent ordering can change for close or repeated eigenvalues, so values in the same row do not necessarily represent the same mode shape. Analytical mode indices and wave numbers follow the equations in each section.


![](../../Verification/media/V.7.1.png)
**Figure V.7.1** Contour Plot of Mode Shapes

**Table V.7.1** Natural Frequencies of 3D Rigid Rectangular Tank

| l | m | n | Analytic solution<br>alpha | Analytic solution<br>beta | Analytic solution<br>gamma | Analytic solution<br>omega (rad/s) | Analytic solution<br>f (Hz) | Numerical solution<br>8x6x4 | Numerical solution<br>12x9x6 | Numerical solution<br>16x12x8 | Numerical solution<br>16x12x8-P6 | Numerical solution<br>16x12x8-T4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0.000000 | 0.000000 | 0.078540 | 116.238928 | 18.5000 | 18.6191 | 18.5529 | 18.5297 | 18.5242 | 18.5295 |
| 1 | 0 | 1 | 0.078540 | 0.000000 | 0.078540 | 164.386669 | 26.1630 | 26.3314 | 26.2377 | 26.205 | 26.1785 | 26.3715 |
| 0 | 1 | 1 | 0.000000 | 0.104720 | 0.078540 | 193.731547 | 30.8333 | 31.131 | 30.9654 | 30.9076 | 30.9008 | 31.0321 |
| 1 | 1 | 1 | 0.078540 | 0.104720 | 0.078540 | 225.927866 | 35.9575 | 36.2741 | 36.098 | 36.0365 | 36.1389 | 36.3651 |
| 2 | 0 | 1 | 0.157080 | 0.000000 | 0.078540 | 259.918145 | 41.3673 | 42.2775 | 41.7704 | 41.5937 | 41.5089 | 42.0162 |
| 2 | 1 | 1 | 0.157080 | 0.104720 | 0.078540 | 302.618350 | 48.1632 | 49.0903 | 48.5738 | 48.3938 | 48.6972 | 49.1273 |
| 0 | 2 | 1 | 0.000000 | 0.209440 | 0.078540 | 331.048613 | 52.6880 | 54.8624 | 53.6503 | 53.228 | 53.287 | 53.4984 |
| 0 | 0 | 2 | 0.000000 | 0.000000 | 0.235619 | 348.716785 | 55.5000 | 57.9357 | 56.7676 | 56.3055 | 56.1504 | 56.2974 |
| 1 | 2 | 1 | 0.078540 | 0.209440 | 0.078540 | 350.862754 | 55.8415 | 58.7365 | 56.9352 | 56.3611 | 56.7324 | 56.9533 |
| 1 | 0 | 2 | 0.078540 | 0.000000 | 0.235619 | 367.579766 | 58.5021 | 61.617 | 59.8817 | 59.2761 | 59.0741 | 59.91 |
| 3 | 0 | 1 | 0.235619 | 0.000000 | 0.078540 | 367.579766 | 58.5021 | 61.617 | 59.8817 | 59.2761 | 59.0789 | 59.939 |
| 0 | 1 | 2 | 0.000000 | 0.104720 | 0.235619 | 381.606892 | 60.7346 | 63.8157 | 62.0988 | 61.4999 | 61.399 | 62.0894 |
| 1 | 1 | 2 | 0.078540 | 0.104720 | 0.235619 | 398.917671 | 63.4897 | 66.4765 | 64.811 | 64.2307 | 64.185 | 65.1938 |
| 3 | 1 | 1 | 0.235619 | 0.104720 | 0.078540 | 398.917671 | 63.4897 | 66.4765 | 64.811 | 64.2307 | 64.6278 | 65.3584 |
| 2 | 2 | 1 | 0.157080 | 0.209440 | 0.078540 | 404.523346 | 64.3819 | 66.7128 | 65.4134 | 64.9608 | 66.1404 | 66.5128 |
| 2 | 0 | 2 | 0.157080 | 0.000000 | 0.235619 | 419.105416 | 66.7027 | 69.9335 | 68.1335 | 67.5055 | 67.0949 | 69.9077 |

For a rectangular water tank with dimensions of $40\,\mathrm{m}$ (width) and $20\,\mathrm{m}$ (height), the natural frequencies of four two-dimensional meshes were compared with the analytical solution. The analytical solution always uses $m = 0$.


**Table V.7.2** Natural Frequencies of 2D Rigid Rectangular Tank

| l | m | n | Analytic solution<br>alpha | Analytic solution<br>beta | Analytic solution<br>gamma | Analytic solution<br>omega (rad/s) | Analytic solution<br>f (Hz) | Numerical solution<br>8x4 | Numerical solution<br>12x6 | Numerical solution<br>16x8 | Numerical solution<br>16x8-T3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0.000000 | 0.000000 | 0.078540 | 116.238928 | 18.5000 | 18.6191 | 18.5529 | 18.5297 | 18.5296 |
| 1 | 0 | 1 | 0.078540 | 0.000000 | 0.078540 | 164.386669 | 26.1630 | 26.3314 | 26.2377 | 26.205 | 26.2881 |
| 2 | 0 | 1 | 0.157080 | 0.000000 | 0.078540 | 259.918145 | 41.3673 | 42.2775 | 41.7704 | 41.5937 | 41.8007 |
| 0 | 0 | 2 | 0.000000 | 0.000000 | 0.235619 | 348.716785 | 55.5000 | 58.7365 | 56.9352 | 56.3055 | 56.2984 |
| 1 | 0 | 2 | 0.078540 | 0.000000 | 0.235619 | 367.579766 | 58.5021 | 61.617 | 59.8817 | 59.2761 | 59.5851 |
| 3 | 0 | 1 | 0.235619 | 0.000000 | 0.078540 | 367.579766 | 58.5021 | 61.617 | 59.8817 | 59.2761 | 59.6025 |
| 2 | 0 | 2 | 0.157080 | 0.000000 | 0.235619 | 419.105416 | 66.7027 | 69.9335 | 68.1335 | 67.5055 | 68.6724 |
| 4 | 0 | 1 | 0.314159 | 0.000000 | 0.078540 | 479.265379 | 76.2775 | 83.066 | 79.6017 | 78.1423 | 78.4388 |



**Input File**

- tank2d-8x4.inp : 2 dimensional rectangular tank, 8x4 elements, AC2D4

- tank2d-12x6.inp : 2 dimensional rectangular tank, 12x6 elements, AC2D4

- tank2d-16x8.inp : 2 dimensional rectangular tank, 16x8 elements, AC2D4

- tank2d-16x8-T3.inp : 2 dimensional rectangular tank, 16x8\*2 elements, AC2D3

- tank3d-8x6x4.inp : 3 dimensional rectangular tank, 8x6x4 elements, AC3D8

- tank3d-12x9x6.inp : 3 dimensional rectangular tank, 12x9x6 elements, AC3D8

- tank3d-16x12x8.inp : 3 dimensional rectangular tank, 16\*12\*8 elements, AC3D8

- tank3d-16x12x8-T4.inp : 3 dimensional rectangular tank, 16\*12\*8\*6 elements, AC3D4

- tank3d-16x12x8-P6.inp : 3 dimensional rectangular tank, 16\*12\*8\*2 elements, AC3D6

## V.7.2 Sloshing Natural Frequencies in a Rigid Rectangular Tank

For an incompressible fluid, the natural frequencies of free-surface sloshing in a rectangular tank can be derived analytically (Lamb, 1945).


$$
\begin{array}{r}
\omega_{mn} = \sqrt{gk_{mn}\tanh\left( k_{mn}H \right)}\tag{V.7.2}
\end{array}
$$

where

$$
\begin{array}{r}
\ k_{mn} = \sqrt{\alpha_{m}^{2} + \beta_{n}^{2}},\ \ \alpha_{m} = \frac{m\pi}{L_{x}},\ \ \beta_{n} = \frac{n\pi}{L_{y}},\ \ m,n = 0,1,2,\ldots\tag{V.7.3}
\end{array}
$$

Housner (1957) proposed the following approximate formula for the fundamental frequency.


$$
\begin{array}{r}
\omega^{2} = \frac{g}{L/2}\sqrt{\frac{5}{2}}\tanh\left( \sqrt{\frac{5}{2}}\frac{H}{L/2}\  \right)\tag{V.7.4}
\end{array}
$$

Here, $L$ is the length in the direction of excitation.


The 3D examples use $L_x=19.6\,\mathrm{m}$, $L_y=58.8\,\mathrm{m}$, $H=11.2\,\mathrm{m}$, and $g=9.81\,\mathrm{m/s^2}$. The 2D examples have a length of $58.8\,\mathrm{m}$ and a water depth of $11.2\,\mathrm{m}$, with $k_m=m\pi/58.8$ in Table V.7.4. The zero-frequency row in each table is the spatially constant pressure mode.

**Table V.7.3** Natural Frequencies of Sloshing Modes in 3D Rigid Rectangular Tank

| m | n | kmn (1/m) | f (Hz) | Numerical solution<br>10x30x6 | Numerical solution<br>20x60x11 | Numerical solution<br>20x60x11-P6 | Numerical solution<br>20x60x11-T4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0.000000 | 0.000000 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0.053428 | 0.084350 | 0.0844163 | 0.0843683 | 0.0843676 | 0.0843723 |
| 0 | 2 | 0.106857 | 0.148694 | 0.149068 | 0.148796 | 0.148783 | 0.148874 |
| 0 | 3 | 0.160285 | 0.194141 | 0.195056 | 0.19439 | 0.194329 | 0.194702 |
| 1 | 0 | 0.160285 | 0.194141 | 0.195056 | 0.19439 | 0.194343 | 0.195071 |
| 1 | 1 | 0.168956 | 0.200296 | 0.201226 | 0.200551 | 0.200536 | 0.201349 |
| 1 | 2 | 0.192639 | 0.215885 | 0.216947 | 0.216181 | 0.216238 | 0.217327 |
| 0 | 4 | 0.213714 | 0.228534 | 0.230264 | 0.229004 | 0.228874 | 0.229771 |
| 1 | 3 | 0.226678 | 0.235858 | 0.237313 | 0.236266 | 0.236372 | 0.237929 |
| 0 | 5 | 0.267142 | 0.256999 | 0.259196 | 0.257612 | 0.257536 | 0.258952 |
| 1 | 4 | 0.267142 | 0.256999 | 0.259909 | 0.257787 | 0.257734 | 0.260181 |
| 1 | 5 | 0.311539 | 0.277975 | 0.281321 | 0.278901 | 0.278968 | 0.281839 |
| 0 | 6 | 0.320571 | 0.282024 | 0.286557 | 0.283247 | 0.282861 | 0.285685 |
| 2 | 0 | 0.320571 | 0.282024 | 0.286557 | 0.283247 | 0.282862 | 0.287921 |
| 2 | 1 | 0.324993 | 0.283983 | 0.28854 | 0.285216 | 0.284879 | 0.290092 |
| 2 | 2 | 0.337911 | 0.289622 | 0.294289 | 0.290893 | 0.290692 | 0.296245 |


**Table V.7.4** Natural Frequencies of Sloshing Modes in 2D Rigid Rectangular Tank

| m | km (1/m) | f (Hz) | Numerical solution<br>30x6 | Numerical solution<br>60x11 | Numerical solution<br>60x11-T3 |
| --- | --- | --- | --- | --- | --- |
| 0 | 0.000000 | 0.000000 | 0 | 0 | 0 |
| 1 | 0.053428 | 0.084350 | 0.0844163 | 0.0843683 | 0.0843723 |
| 2 | 0.106857 | 0.148694 | 0.149068 | 0.148796 | 0.148875 |
| 3 | 0.160285 | 0.194141 | 0.195056 | 0.19439 | 0.194722 |
| 4 | 0.213714 | 0.228534 | 0.230264 | 0.229004 | 0.229799 |
| 5 | 0.267142 | 0.256999 | 0.259909 | 0.257787 | 0.259258 |
| 6 | 0.320571 | 0.282024 | 0.286557 | 0.283247 | 0.285611 |
| 7 | 0.373999 | 0.304783 | 0.311438 | 0.306572 | 0.310062 |
| 8 | 0.427428 | 0.325879 | 0.335203 | 0.328375 | 0.333244 |
| 9 | 0.480856 | 0.345663 | 0.358247 | 0.349017 | 0.355533 |
| 10 | 0.534284 | 0.364366 | 0.380845 | 0.368738 | 0.377183 |
| 11 | 0.587713 | 0.382152 | 0.403204 | 0.387712 | 0.398377 |


**Input File**

- sloshing2d-30x6.inp : 2 dimensional rectangular tank, 30\*6 elements, AC2D4

- sloshing2d-60x11.inp : 2 dimensional rectangular tank, 60\*11 elements, AC2D4

- sloshing2d-60x11-T3.inp : 2 dimensional rectangular tank, 60\*11\*2 elements, AC2D3

- sloshing3d-10x30x6.inp : 3 dimensional rectangular tank, 10\*30\*6 elements, AC3D8

- sloshing3d-20x60x11.inp : 3 dimensional rectangular tank, 20\*60\*11 elements, AC3D8

- sloshing3d-20x60x11-T4.inp : 3 dimensional rectangular tank, 20\*60\*11\*6 elements, AC3D4

- sloshing3d-20x60x11-P6.inp : 3 dimensional rectangular tank, 20\*60\*11\*2 elements, AC3D6

## V.7.3 Rectangular Liquid Storage Tank Analysis

Natural frequencies were calculated for rectangular tanks with different aspect ratios, where the liquid dimensions are $L_x$, $L_y$, and $H$. The dimensions and material properties are summarized below.

**Table V.7.5** Dimensions and Material Properties of Rectangular Tanks

|                               | Ly/Lx = 3              | Ly/Lx = 2 | Ly/Lx = 1 |
|-------------------------------|------------------------|-----------|-----------|
| Liquid length, L<sub>x</sub>  | 20 m                   | 20 m      | 20 m      |
| Liquid length, L<sub>y</sub>  | 60 m                   | 40 m      | 20 m      |
| Depth, H                      | 10 m                   | 10 m      | 10 m      |
| Water density                 | 1,000 kg/m<sup>3</sup> | 1,000 kg/m<sup>3</sup> | 1,000 kg/m<sup>3</sup> |
| Wall height, H<sub>w</sub>    | 10 m                   | 10 m      | 10 m      |
| Young's modulus, E            | 20.776 GPa             | 20.776 GPa | 20.776 GPa |
| Wall thickness, t<sub>w</sub> | 1 m                    | 1 m       | 1 m       |
| Poisson's ratio               | 0.17                   | 0.17      | 0.17      |
| Wall density                  | 2,300 kg/m<sup>3</sup> | 2,300 kg/m<sup>3</sup> | 2,300 kg/m<sup>3</sup> |

The following table shows the convective and impulsive frequency results.

**Table V.7.6** Fundamental Frequencies of Rectangular Tanks (Hz)

|                         | Ly/Lx = 3<br>FEM | Ly/Lx = 3<br>Reference | Ly/Lx = 2<br>FEM | Ly/Lx = 2<br>Reference | Ly/Lx = 1<br>FEM | Ly/Lx = 1<br>Reference |
|-------------------------|------------------|------------------------|------------------|------------------------|------------------|------------------------|
| Tank only               | 5.329            | -                      | 5.918            | -                      | 9.221            | -                      |
| Water only (Convective) | 0.07908          | 0.07907 (Lamb, 1945)   | 0.1132           | 0.1131 (Lamb, 1945)    | 0.1895           | 0.1892 (Lamb, 1945)    |
| FSI (Convective)        | 0.07904          | -                      | 0.1131           | -                      | 0.1894           | -                      |
| FSI (Impulsive)         | 3.803            | -                      | 4.234            | -                      | 6.676            | -                      |

![](../../Verification/media/V.7.2.png)
**Figure V.7.2** Modes of Rectangular Tanks

**Input File**

- `rect.inp`

```console
hfAnalyzer rect.inp -p "3-Fine"   # Ly/Lx = 3
hfAnalyzer rect.inp -p "2-Fine"   # Ly/Lx = 2
hfAnalyzer rect.inp -p "1-Fine"   # Ly/Lx = 1
```

## V.7.4 Cylindrical Liquid Storage Tank Analysis

Eigenvalue analyses were performed for the Broad Tank and Tall Tank presented by Haroun and Housner (1981). Both the rigid condition (fluid only) and the flexible condition (fluid-structure interaction system) were considered.

**Table V.7.7** Dimensions and Material Properties of Cylindrical Tanks

|                                   | Tall Tank                 | Broad Tank |
|-----------------------------------|---------------------------|------------|
| Radius, R                         | 7.32 m                    | 18.3 m     |
| Water height, H                   | 21.96 m                   | 12.2 m     |
| Wall height, H<sub>s</sub>        | 21.96 m                   | 12.2 m     |
| Wall thickness, t                 | 2.54 cm                   | 2.54 cm    |
| Water density                     | 1,000 kg/m<sup>3</sup>    |            |
| Water bulk modulus, K<sub>w</sub> | 2.1904E+9 N/m<sup>2</sup> |            |
| Wall density                      | 7,840 kg/m<sup>3</sup>    |            |
| Wall Poisson's ratio              | 0.3                       |            |
| Wall elasticity                   | 206.7 GPa                 |            |

Four analysis cases were calculated with coarse and fine meshes: tank only, water only for the convective component, FSI for the convective component, and FSI for the impulsive component. Cylindrical tanks have many local modes, so modes with an Effective Modal Mass Ratio of 0.01 or less were excluded.

**Table V.7.8** Fundamental Frequencies of Cylindrical Tanks (Hz)

|                         | Tall Tank<br>FEM-Coarse Mesh | Tall Tank<br>FEM-Fine Mesh | Tall Tank<br>Reference  | Broad Tank<br>FEM-Coarse Mesh | Broad Tank<br>FEM-Fine Mesh | Broad Tank<br>Reference |
|-------------------------|------------------------------|----------------------------|-------------------------|-------------------------------|-----------------------------|-------------------------|
| Tank only               | 19.1747                      | 19.1706                    | -                       | 34.0506                       | 34.0155                     | -                       |
| Water only (Convective) | 0.250887                     | 0.250416                   | 0.2500 (Veletsos, 1984) | 0.145256                      | 0.145158                    | 0.1451 (Veletsos, 1984) |
| FSI (Convective)        | 0.250762                     | 0.250291                   | -                       | 0.145196                      | 0.145097                    | -                       |
| FSI (Impulsive)         | 5.32744                      | 5.30438                    | -                       | 6.20135                       | 6.15999                     | -                       |

The natural frequency of a convective mode (sloshing frequency) can be derived for a rigid tank with incompressible fluid. Veletsos (1984) derived the following analytic solution.

$$
\begin{array}{r}
\omega_j^2 = \frac{\lambda_j g}{R}\tanh\left(\lambda_j\frac{H}{R}\right)\tag{V.7.5}
\end{array}
$$

Here, $\lambda_j$ is a root of $\frac{dJ_1(x)}{dx} = 0$. The first three values are $\lambda_1 = 1.8411837813406593$, $\lambda_2 = 5.331442773525033$, and $\lambda_3 = 8.536316366346286$. The solutions by Veletsos (1984) are listed as reference values in the table.

Housner (1957) proposed the following approximate equation for the fundamental frequency.

$$
\begin{array}{r}
\omega^2 = \frac{g}{R}\sqrt{\frac{27}{8}}\tanh\left(\sqrt{\frac{27}{8}}\frac{H}{R}\right)\tag{V.7.6}
\end{array}
$$

![](../../Verification/media/V.7.3.png)
**Figure V.7.3** Modes of the Broad Cylindrical Tank (Fine Mesh): tank-only, convective water-only, and impulsive FSI modes from left to right.

![](../../Verification/media/V.7.4.png)
**Figure V.7.4** Modes of the Tall Cylindrical Tank (Fine Mesh): tank-only, convective water-only, and impulsive FSI modes from left to right.

**Input File**

- `cylinder.inp`

```console
hfAnalyzer cylinder.inp -p "B-Fine"     # Broad tank (Fine Mesh)
hfAnalyzer cylinder.inp -p "B-Coarse"   # Broad tank (Coarse Mesh)
hfAnalyzer cylinder.inp -p "T-Fine"     # Tall tank (Fine Mesh)
hfAnalyzer cylinder.inp -p "T-Coarse"   # Tall tank (Coarse Mesh)
```

## V.7.5 HydroStaticPressure Verification

HydroStaticPressure is verified using the structural models made with 2D and 3D solid elements, as shown in the figure. The 2D example uses a CPS4 solid wall with width $1\,\mathrm{m}$, height $10\,\mathrm{m}$, and element size $0.5\,\mathrm{m}$. The 3D example uses a C3D8 solid wall with thickness $1\,\mathrm{m}$, loaded length $10\,\mathrm{m}$ in the global $Y$ direction, cantilever height $5\,\mathrm{m}$ in the global $Z$ direction, and element size $0.5\,\mathrm{m}$. The 2D example constrains the root edge. The 3D example constrains the bottom face at $Z=0$, so the model behaves as a global $Z$-direction cantilever. Both examples apply hydrostatic pressure to the positive $X$ face. The 2D free surface is at $Y=10\,\mathrm{m}$, the 3D free surface is at $Z=5\,\mathrm{m}$, and the unit weight is $\gamma=9810$.

![](../../Verification/media/solid.png)
**Figure V.7.5** 2D and 3D solid cantilever models for SurfaceDistributed hydrostatic pressure verification.

The expected resultants are

$$
F_{2D}=\frac{1}{2}\gamma H^2 t
      =\frac{1}{2}(9810)(10)^2(1)
      =4.905\times 10^5,
$$

$$
F_{3D}=\frac{1}{2}\gamma H_Z^2 L_Y
      =\frac{1}{2}(9810)(5)^2(10)
      =1.22625\times 10^6.
$$

As a second example, the `rect.inp` and `cylinder.inp` examples from the preceding section are modified so that hydrostatic pressure is applied instead of fluid. The following stress values are from the final frame of the hydrostatic reporting runs. Each entry summarizes the minimum and maximum values over the printed shell stress points of the selected bottom stress element. Stress values are in MPa.

![](../../Verification/media/rect13.png)
**Figure V.7.6** Rectangular tank model used for hydrostatic pressure reporting verification.

![](../../Verification/media/cylinder.png)
**Figure V.7.7** Cylindrical tank model used for hydrostatic pressure reporting verification.

**Table V.7.9** Bottom Stress Results from HydroStaticPressure Reporting Examples

| Model       | Parameter | Location          | Element | S<sub>11,min</sub> | S<sub>11,max</sub> | S<sub>22,min</sub> | S<sub>22,max</sub> | max \|S<sub>12</sub>\| |
|-------------|-----------|-------------------|---------|--------------------|--------------------|--------------------|--------------------|------------------------|
| Rectangular | 1-Fine    | Long side center  | 1000611 | -3.826             | 3.946              | -0.628             | 0.659              | 0.052                  |
| Rectangular | 1-Fine    | Short side center | 1000810 | -3.826             | 3.946              | -0.628             | 0.659              | 0.052                  |
| Rectangular | 2-Fine    | Long side center  | 1001021 | -7.435             | 7.511              | -1.257             | 1.276              | 0.016                  |
| Rectangular | 2-Fine    | Short side center | 1001410 | -3.563             | 3.709              | -0.584             | 0.619              | 0.052                  |
| Rectangular | 3-Fine    | Long side center  | 1001431 | -8.261             | 8.288              | -1.403             | 1.410              | 0.004                  |
| Rectangular | 3-Fine    | Short side center | 1002010 | -3.550             | 3.697              | -0.581             | 0.617              | 0.051                  |
| Cylindrical | B-Fine    | Bottom point      | 1786    | -40.868            | 40.868             | -2.269             | 49.547             | 6.183                  |

**Input File**

- `hydrostatic-surface2d-cantilever.inp`: compares variable `Pressure` and `HydroStaticPressure` on a 2D solid cantilever.
- `hydrostatic-surface3d-cantilever.inp`: compares variable `Pressure` and `HydroStaticPressure` on a 3D solid cantilever.
- `hydrostatic-rect.inp`: prints selected displacement, reaction, and bottom stress results for the `1-Fine`, `2-Fine`, and `3-Fine` rectangular tank parameters.
- `hydrostatic-cylinder.inp`: prints selected displacement, reaction, and bottom stress results for the `B-Fine` cylindrical broad tank parameter.

```console
hfAnalyzer hydrostatic-surface2d-cantilever.inp
hfAnalyzer hydrostatic-surface3d-cantilever.inp
hfAnalyzer hydrostatic-rect.inp -p "1-Fine"
hfAnalyzer hydrostatic-rect.inp -p "2-Fine"
hfAnalyzer hydrostatic-rect.inp -p "3-Fine"
hfAnalyzer hydrostatic-cylinder.inp -p "B-Fine"
```

## V.7.6 Hydrodynamic Pressure on a Rigid Dam with AcousticFarField

The hydrodynamic pressure that a reservoir modeled with `*Constraint, Type=AcousticFarField` exerts on a rigid dam moving with the ground is compared with the analytical solution for a compressible fluid. The dam face ($X=0$) of a 2D reservoir with depth $H=100\,\mathrm{m}$ and length $5\,\mathrm{km}$ receives the ground acceleration through `Boundary, NX, Ground`. The free surface has zero pressure through `Boundary, PY, Release`, the bottom is rigid, and $X=5\,\mathrm{km}$ is the radiation terminal. The inlet nodes on the dam face have no structural degrees of freedom, so `Ground` is used instead of `Aligned`.

The bulk modulus and density of water are $2.1904\,\mathrm{GPa}$ and $1000\,\mathrm{kg/m^3}$, giving a sound speed $c=1480\,\mathrm{m/s}$. The ground acceleration is the 90° component recorded at Gilroy Array #1 in the Loma Prieta earthquake, with a peak ground acceleration of $4.754\,\mathrm{m/s^2}$. The fluid volume has stiffness-proportional Rayleigh damping $\beta=2(0.01)/(2\pi f_1)$, which gives a 1 % damping ratio at the first reservoir frequency $f_1=c/4H=3.7\,\mathrm{Hz}$. The grid has 100 divisions (50 m) in $X$, and the number of depth divisions $N_Y$ is 10 or 20. The analysis runs for $10\,\mathrm{s}$ with a time step of $0.005\,\mathrm{s}$.

For a reservoir of infinite length, the dam-face pressure in the frequency domain is given by the following series (Chopra, 1967). Stiffness-proportional damping multiplies the fluid stiffness term by $(1+i\omega\beta)$, so the sound speed becomes $c\sqrt{1+i\omega\beta}$ and the pressure gradient at the dam face is scaled by $1/(1+i\omega\beta)$.

$$
\begin{array}{r}
p(y,\omega)=\dfrac{2\rho\,a_g(\omega)}{H(1+i\omega\beta)}\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{\lambda_n\mu_n}\cos\lambda_n y\tag{V.7.7}
\end{array}
$$

where

$$
\begin{array}{r}
\lambda_n=\dfrac{(2n-1)\pi}{2H},\quad \mu_n=\sqrt{\lambda_n^2-\dfrac{\omega^2}{c^2(1+i\omega\beta)}},\quad \mathrm{Re}\,\mu_n>0\tag{V.7.8}
\end{array}
$$

$y$ is the height above the bottom and $a_g(\omega)$ is the Fourier transform of the ground acceleration. The time history is obtained by the inverse FFT of Eq. (V.7.7). As $\omega\to 0$ the solution becomes the incompressible one, with a bottom pressure of $0.743\rho a_g H$. The table and figure also show the incompressible solution and the Westergaard (1933) approximation $p=\frac{7}{8}\rho a_g\sqrt{H(H-y)}$, both computed with the peak ground acceleration.

![](../../Verification/media/V.7.8.png)
**Figure V.7.8** Hydrodynamic Pressure History at the Bottom of the Rigid Dam

![](../../Verification/media/V.7.9.png)
**Figure V.7.9** Peak Hydrodynamic Pressure along the Rigid Dam Face

**Table V.7.10** Peak Hydrodynamic Pressure on the Rigid Dam Face

| y (m) | Hyfeast<br>N<sub>Y</sub> = 10 (kPa) | Hyfeast<br>N<sub>Y</sub> = 20 (kPa) | Analytical<br>(kPa) | Ratio<br>N<sub>Y</sub> = 10 | Ratio<br>N<sub>Y</sub> = 20 | Incompressible<br>(kPa) |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 548.6 | 549.9 | 548.2 | 1.001 | 1.003 | 353.0 |
| 10 | 540.8 | 542.4 | 540.5 | 1.001 | 1.004 | 350.6 |
| 20 | 520.8 | 521.7 | 520.7 | 1.000 | 1.002 | 343.4 |
| 30 | 491.3 | 491.6 | 491.2 | 1.000 | 1.001 | 331.2 |
| 40 | 454.2 | 454.5 | 454.0 | 1.000 | 1.001 | 313.6 |
| 50 | 408.6 | 408.8 | 408.4 | 1.000 | 1.001 | 290.1 |
| 60 | 355.2 | 355.4 | 355.0 | 1.001 | 1.001 | 259.9 |
| 70 | 292.7 | 292.7 | 292.3 | 1.001 | 1.001 | 221.5 |
| 80 | 218.3 | 218.6 | 218.1 | 1.001 | 1.002 | 172.4 |
| 90 | 131.1 | 128.5 | 128.1 | 1.023 | 1.003 | 107.2 |

The time history and the peak pressure at each depth agree with the analytical solution. The 2.3 % error of $N_Y=10$ at $10\,\mathrm{m}$ below the surface arises because $10\,\mathrm{m}$ elements cannot follow the steep pressure gradient near the surface; it drops to 0.3 % with $N_Y=20$. Because the dominant ground motion content lies near $f_1$, the peak bottom pressure is about 55 % larger than the incompressible solution.

**Input File**

- `rigid-dam-farfield.inp`: rigid dam with an AcousticFarField reservoir. Reads the ground acceleration from `RSN765_LOMAP_G01090.AT2`.

```console
hfAnalyzer rigid-dam-farfield.inp                  # NY = 10
hfAnalyzer rigid-dam-farfield.inp -p "<NY>=20"     # NY = 20
```

**References**

1.  Lamb, H. (1945). *Hydrodynamics*, 6th Edition, Dover Publications.

2.  Veletsos, A. S. (1984). Seismic response and design of liquid storage tanks. *Guidelines for the Seismic Design of Oil and Gas Pipeline Systems*, ASCE.

3.  Housner, G. W. (1957). Dynamic pressures on accelerated fluid containers. *Bulletin of the Seismological Society of America*, 47(1), 15-35.

4.  Haroun, M. A., & Housner, G. W. (1981). Earthquake response of deformable liquid storage tanks. *Journal of Applied Mechanics*, 48(2), 411-418.

5.  Haroun, M. A. (1983). Vibration studies and tests of liquid storage tanks. *Earthquake Engineering & Structural Dynamics*, 11(2), 179-206.

6.  Lee, J. H., & Cho, J.-R. (2024). Simplified earthquake response analysis of rectangular liquid storage tanks considering fluid-structure interactions. *Engineering Structures*, 300, 117157.

7.  Westergaard, H. M. (1933). Water pressures on dams during earthquakes. *Transactions of the American Society of Civil Engineers*, 98, 418-433.

8.  Chopra, A. K. (1967). Hydrodynamic pressures on dams during earthquakes. *Journal of the Engineering Mechanics Division*, ASCE, 93(EM6), 205-223.
