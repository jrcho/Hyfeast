# C.7 Fluid-Structure Interface on Nonconformal Meshes

**Application.** For the fluid-structure interaction system of a rectangular liquid storage tank, the two interface formulations for water and tank meshes that do not match are compared with a conformal reference model. The natural frequencies (Tables 2 to 5) and the earthquake response (Tables 6 and 7) of Cho et al. (2023) are recomputed with the current hfAnalyzer.

## Model

The water in the tank measures $19.6\times58.8\times11.2\,\mathrm{m}$ in $x$, $y$ and $z$ and is meshed with 8-node acoustic elements AC3D8. The $1.2\,\mathrm{m}$ thick tank is meshed with 4-node shells S4F and measures $20.8\times60\times14.3\,\mathrm{m}$ at its mid-surface. The water has a density of $1000\,\mathrm{kg/m^3}$ and a bulk modulus of $2.1904\,\mathrm{GPa}$; the tank has an elastic modulus of $20.776\,\mathrm{GPa}$, a Poisson's ratio of 0.17 and a density of $2300\,\mathrm{kg/m^3}$. Sloshing is ignored and the dynamic pressure at the free surface is zero. The tank bottom is fixed.

The outer faces of the water lie half a wall thickness inside the shell mid-surface. The two meshes are connected with the `acousticSurface, solidSurface, density, radius, formulation` form of `*Constraint, Type=AcousticSolidLink`. A surface made of the side and bottom faces of the water is linked to the whole tank shell surface.

**Table C.7.5** Formulations and coupling methods for nonconformal fluid–structure interfaces

| Interface | `formulation` | Method |
|---|---|---|
| I | `UseIntegration` | Integrates the product of the shape functions of both meshes with a high order along the fluid element faces. No extra degrees of freedom. |
| C | `UseConstraint` | Creates a normal displacement degree of freedom at each fluid boundary node and constrains it to the point of the tank surface met along the normal. |

The integration order of `UseIntegration` is `NonsmoothIntegrationLevel` of `*Environment, TYPE=Control` (default 3, precision 9).

In the model names, S is the tank, F is the water, the number is the approximate element size [m] and R is the reference. The reference model SR-FR meshes the tank with about $1\,\mathrm{m}$ elements but with a $0.6\,\mathrm{m}$ corner strip, so the water boundary nodes coincide with the tank mesh nodes along the normal. On such a conformal mesh both surfaces have the same shape functions, and `UseIntegration` builds the same matrix as the conventional conformal interface element. The other models divide the tank and the water uniformly, so the meshes do not match at the interface.

**Table C.7.1** Models

| Model | Tank element size | Tank elements ($x\times y\times z$) | Water element size | Water elements ($x\times y\times z$) | Mesh |
|---|---|---|---|---|---|
| SR-FR | 1 m | 3,716 (22×62×14) | 1 m | 13,200 (20×60×11) | Conformal |
| S1-F1-I/C | 1 m | 3,528 (21×60×14) | 1 m | 13,200 (20×60×11) | Nonconformal |
| S1-F2-I/C | 1 m | 3,528 (21×60×14) | 2 m | 1,800 (10×30×6) | Nonconformal |
| S1-F3-I/C | 1 m | 3,528 (21×60×14) | 3 m | 560 (7×20×4) | Nonconformal |
| S1-F4-I/C | 1 m | 3,528 (21×60×14) | 4 m | 225 (5×15×3) | Nonconformal |
| S2-F2-I/C | 2 m | 860 (10×30×7) | 2 m | 1,800 (10×30×6) | Nonconformal |
| S2-F3-I/C | 2 m | 860 (10×30×7) | 3 m | 560 (7×20×4) | Nonconformal |
| S2-F4-I/C | 2 m | 860 (10×30×7) | 4 m | 225 (5×15×3) | Nonconformal |
| S3-F3-I/C | 3 m | 410 (7×20×5) | 3 m | 560 (7×20×4) | Nonconformal |
| S3-F4-I/C | 3 m | 410 (7×20×5) | 4 m | 225 (5×15×3) | Nonconformal |

![](../../Case-Studies/media/C.7.1.png)
**Figure C.7.1** Tank Shell (Gray) and Water (Blue) Meshes of (a) SR-FR and (b) S3-F4

## Natural Frequencies

The eigenvalue analyses compute the lowest modes from the mass and stiffness matrices without damping. The frequencies below are from the current code and equal the values of Tables 2 to 5 of the paper for every model to the printed digits. The error is the relative error of the first frequency $f_1$ to the reference model (SR, FR, SR-FR).

**Table C.7.2** Natural Frequencies of the Tank and the Water Alone (Hz)

| Model | $f_1$ | $f_2$ | $f_3$ | Error (%) |
|---|---|---|---|---|
| SR | 3.404 | 3.436 | 4.814 | - |
| S1 | 3.404 | 3.436 | 4.815 | 0.00 |
| S2 | 3.416 | 3.447 | 4.846 | 0.35 |
| S3 | 3.426 | 3.457 | 4.877 | 0.65 |
| FR | 33.06 | 35.38 | 41.56 | - |
| F1 | 33.06 | 35.38 | 41.56 | 0.00 |
| F2 | 33.13 | 35.44 | 41.63 | 0.21 |
| F3 | 33.25 | 35.56 | 41.76 | 0.57 |
| F4 | 33.41 | 35.71 | 41.94 | 1.06 |

**Table C.7.3** Natural Frequencies of the Coupled System (Hz)

| Model | I $f_1$ | I $f_2$ | I $f_3$ | I error (%) | C $f_1$ | C $f_2$ | C $f_3$ | C error (%) |
|---|---|---|---|---|---|---|---|---|
| SR-FR | 2.791 | 2.871 | 3.979 | - | 2.791 | 2.871 | 3.979 | - |
| S1-F1 | 2.791 | 2.870 | 3.980 | 0.00 | 2.790 | 2.869 | 3.980 | -0.04 |
| S1-F2 | 2.812 | 2.891 | 4.009 | 0.75 | 2.808 | 2.888 | 4.010 | 0.61 |
| S1-F3 | 2.840 | 2.920 | 4.050 | 1.76 | 2.830 | 2.911 | 4.050 | 1.40 |
| S1-F4 | 2.878 | 2.957 | 4.104 | 3.12 | 2.857 | 2.940 | 4.100 | 2.36 |
| S2-F2 | 2.820 | 2.900 | 4.035 | 1.04 | 2.819 | 2.899 | 4.037 | 1.00 |
| S2-F3 | 2.849 | 2.929 | 4.076 | 2.08 | 2.839 | 2.921 | 4.077 | 1.72 |
| S2-F4 | 2.886 | 2.965 | 4.130 | 3.40 | 2.869 | 2.951 | 4.129 | 2.79 |
| S3-F3 | 2.854 | 2.935 | 4.102 | 2.26 | 2.850 | 2.931 | 4.104 | 2.11 |
| S3-F4 | 2.891 | 2.972 | 4.156 | 3.58 | 2.872 | 2.955 | 4.153 | 2.90 |

S1-F1, whose element sizes are close to the reference, is almost identical to the reference with either formulation even though its meshes do not match. The error grows as the meshes get coarser, but even the coarsest S3-F4 stays at 3.58 % (I) and 2.90 % (C). C is slightly more accurate than I for most models, but the difference is small. With an error of about 2 %, S2-F3 (860 shells, 560 fluid elements) can be used, which is far smaller than the reference model (3,716 shells, 13,200 fluid elements).

## Earthquake Response

The north-south component of the 1940 El Centro earthquake (Caltech corrected record, peak $3.08\,\mathrm{m/s^2}$) is applied in $x$ as a `SeismicRelative` load. The time step equals the record interval of $0.02\,\mathrm{s}$, the analysis lasts $53.4\,\mathrm{s}$ and the default Newmark average acceleration method is used. The tank has Rayleigh damping with a 5 % damping ratio at $3.436\,\mathrm{Hz}$ and $7.297\,\mathrm{Hz}$; the water has no damping. The top displacement of the tank is read at the top node at the center ($y=0$) of the wall with the larger $x$, and the bottom dynamic pressure of the water at the bottom edge node of the water next to the same wall. Peak values are positive maxima.

![](../../Case-Studies/media/C.7.2.png)
**Figure C.7.2** Top Displacement of the Tank and Bottom Dynamic Pressure of the Water: SR-FR and S1-F1-I/C

![](../../Case-Studies/media/C.7.3.png)
**Figure C.7.3** Top Displacement of the Tank and Bottom Dynamic Pressure of the Water: SR-FR and S2-F3-I/C

**Table C.7.4** Peak Values and Their Times

| Model | Displacement time (s) | Peak displacement (mm) | Error (%) | Pressure time (s) | Peak pressure (Pa) | Error (%) |
|---|---|---|---|---|---|---|
| SR-FR | 2.70 | 46.125 | - | 4.50 | 29,957 | - |
| S1-F1-I | 2.70 | 46.147 | 0.05 | 4.50 | 29,946 | -0.04 |
| S1-F1-C | 2.70 | 46.245 | 0.26 | 4.50 | 29,825 | -0.44 |
| S2-F3-I | 2.68 | 46.236 | 0.24 | 4.50 | 29,013 | -3.15 |
| S2-F3-C | 2.68 | 46.476 | 0.76 | 4.50 | 27,983 | -6.59 |

The peaks and their times equal Tables 6 and 7 of the paper. The five histories saved when the paper was computed differ from the current histories by at most $4\times10^{-6}$ of each history's peak over the whole duration, which is within the printed digits of the CSV output. For S1-F1, both formulations give errors below 0.5 % in the peak displacement and pressure. For S2-F3, the pressure error grows to 3.15 % (I) and 6.59 % (C), but the error in the top displacement used for design stays below 1 %, smaller than the error in the first frequency.

## Differences from the Paper

The results have not changed. The input was tidied in two respects.

- The paper computed the reference model with the conformal interface element. The input of this case uses `UseIntegration` on the same mesh, which, as explained above, builds the same matrix, so the frequencies and histories equal the paper.
- The paper text gives the elastic modulus of the tank as $2.0776\times10^{6}\,\mathrm{N/m^2}$, but the value used in the computation is $2.0776\times10^{10}\,\mathrm{Pa}$. This value reproduces the frequencies of the paper.

## Input Files and Running

The inputs are in `Examples/C.7 Nonconformal FSI Rectangular Tank`. Copy `rect-tank-fsi.inp` and the ground acceleration `BaseMotionX.inp` to a working folder and run with the model name as the parameter. Each run performs the eigenvalue analyses of the tank alone, the water alone and the coupled system, followed by the earthquake response analysis.

```bat
hfAnalyzer rect-tank-fsi.inp -n 8                 # SR-FR
hfAnalyzer rect-tank-fsi.inp -p "S2-F3-C" -n 8
```

The natural frequencies are printed in the `Modal properties` tables of the console, and the histories are written to `rect-tank-fsi-<model>.csv`. `run-all.bat` runs the 19 models in turn. `Result/rect-tank-fsi-results.xlsx` holds the frequencies of the tables above and the histories of the figures.

## References

- Cho, J.-R., Lee, J.H., Cho, K., Yoon, H. (2023), Acoustic Interface Element on Nonconformal Finite Element Mesh for Fluid-Structure Interaction Problem, *EESK Journal of Earthquake Engineering*, 27(4), 163-170. <https://doi.org/10.5000/EESK.2023.27.4.163>
- Lee, J.H., Cho, J.-R. (2022), Simplified Analysis of Rectangular Liquid Storage Tanks Considering Fluid-Structure Interaction, *EESK Journal of Earthquake Engineering*, 26(5), 203-209.
