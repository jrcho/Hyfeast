# C.6 Far-Field Models of a Semi-Infinite Reservoir and Dam-Reservoir Interaction

**Application.** Two models that treat a reservoir extending infinitely upstream in the time domain are compared with the analytical solution and applied to the earthquake response of the Pine Flat dam. The rigid-dam parametric study (Table 1) and the dam-reservoir interaction comparison (Figs. 12 and 13) of Cho et al. (2021) are recomputed with the current hfAnalyzer.

## Rigid Dam and Semi-Infinite Reservoir

### Model

A 2D reservoir of depth $H=100\,\mathrm{m}$ touches a rigid dam that moves with the ground. The water has a density of $1000\,\mathrm{kg/m^3}$ and a bulk modulus of $2.1904\,\mathrm{GPa}$, giving a sound speed $c=1480\,\mathrm{m/s}$. The bottom is rigid and the dynamic pressure at the free surface is zero. The two models are compared for reservoir lengths $L$ from 1 to 30 km.

**Table C.6.4** Reservoir far-field models and longitudinal element counts

| Model | Setup | Elements along the length |
|---|---|---|
| AC2D4 | The whole reservoir is meshed with 4-node acoustic elements AC2D4, and a viscous boundary `AcousticImpedance` ($1/c$) closes the far end. The rigid dam is a solid strip with all nodes fixed, linked with `UseConstraint`. | 10 m (1:1), $L/10$ |
| AcousticFarField | The whole reservoir is a far field defined with `*Constraint, Type=AcousticFarField`. Mid-point integration along the length and a radiation terminal at the far end. | 50 m (1:5), $L/50$ |

Both models use 10 divisions over the depth. AcousticFarField follows the mid-point integrated acoustic element of the paper (AC2D4Mx): linear shape functions and one-point integration in the direction of wave propagation. The material damping of the fluid is stiffness-proportional Rayleigh damping with damping ratio $\xi$ at the first reservoir frequency $f_1=c/4H=3.7\,\mathrm{Hz}$, with $\xi$ = 0.5 %, 1 % and 2 %.

The input earthquake is the 90° component of the 1989 Loma Prieta earthquake recorded at Gilroy Array #1 (PEER NGA RSN765, peak $4.75\,\mathrm{m/s^2}$). The analysis covers $50\,\mathrm{s}$ with a time step of $0.005\,\mathrm{s}$.

### Analytical Solution and Error

The resultant $F$ of the hydrodynamic pressure on the rigid dam is, in the frequency domain (Cho, 1998), as follows. Damping is included by replacing the bulk modulus with $B(1+2i\xi)$.

$$
\frac{F(\omega)}{\ddot{u}_g(\omega)}=\frac{8\rho H}{\pi^2}\sum_{n=1}^{\infty}\frac{1}{(2n-1)^2\sqrt{\lambda_n^2-\omega^2/c^2}},\qquad \lambda_n=\frac{(2n-1)\pi}{2H}
$$

The numerical resultant is the trapezoidal integral of the nodal pressures on the dam face; dividing its Fourier transform by that of the ground acceleration gives the transfer function. As in Eq. (19) of the paper, the error is the area of the difference of the transfer function magnitudes over 0 to 25 Hz divided by the area of the analytical magnitude.

$$
e=\frac{\int_0^{25}\big|\,|H(f)|-|H_0(f)|\,\big|\,df}{\int_0^{25}|H_0(f)|\,df}\times100\ (\%)
$$

### Results

![](../../Case-Studies/media/C.6.1.png)
**Figure C.6.1** Resultant Force on the Rigid Dam, $\xi$ = 1 %

![](../../Case-Studies/media/C.6.2.png)
**Figure C.6.2** Transfer Function of the Resultant Force to the Ground Acceleration, $\xi$ = 1 %

Figures C.6.1 and C.6.2 show the resultant force histories and transfer functions for L = 1 and 5 km at 1 % damping. For L = 1 km, waves returning from the far end make the transfer function above the first frequency of 3.7 Hz oscillate around the analytical solution; for L = 5 km both models nearly coincide with it.

![](../../Case-Studies/media/C.6.3.png)
**Figure C.6.3** Error of the Resultant Force Transfer Function in 0–25 Hz against the Reservoir Length

**Table C.6.1** Error of the AC2D4 Model (%)

| L (m) | $\xi$ = 0.5 % | Paper | $\xi$ = 1 % | Paper | $\xi$ = 2 % | Paper |
|---|---|---|---|---|---|---|
| 1,000 | 7.1 | 18.4 | 4.4 | 12.0 | 2.3 | 6.7 |
| 2,000 | 4.2 | 11.7 | 2.0 | 6.3 | 1.2 | 2.9 |
| 3,000 | 2.6 | 8.2 | 1.2 | 3.8 | 1.1 | 1.7 |
| 4,000 | 1.8 | 6.1 | 0.9 | 2.6 | 1.1 | 1.3 |
| 5,000 | 1.4 | 4.6 | 0.8 | 1.8 | 1.1 | 1.2 |
| 6,000 | 1.1 | 3.7 | 0.8 | 1.4 | 1.1 | 1.1 |
| 8,000 | 0.9 | 2.5 | 0.8 | 1.0 | 1.1 | 1.1 |
| 10,000 | 0.7 | 1.8 | 0.8 | 0.9 | 1.1 | 1.1 |
| 15,000 | 0.7 | 1.0 | 0.8 | 0.8 | 1.1 | 1.1 |
| 20,000 | 0.7 | 0.8 | 0.8 | 0.8 | 1.1 | 1.1 |
| 30,000 | 0.7 | 0.7 | 0.8 | 0.8 | 1.1 | 1.1 |

**Table C.6.2** Error of the AcousticFarField Model (%)

| L (m) | $\xi$ = 0.5 % | Paper | $\xi$ = 1 % | Paper | $\xi$ = 2 % | Paper |
|---|---|---|---|---|---|---|
| 1,000 | 7.8 | 24.4 | 5.1 | 17.5 | 3.0 | 9.7 |
| 2,000 | 5.0 | 17.8 | 2.6 | 10.1 | 1.7 | 4.3 |
| 3,000 | 3.3 | 13.0 | 1.8 | 6.1 | 1.6 | 2.6 |
| 4,000 | 2.5 | 9.8 | 1.4 | 4.0 | 1.6 | 1.9 |
| 5,000 | 2.0 | 7.6 | 1.3 | 2.9 | 1.6 | 1.7 |
| 6,000 | 1.7 | 5.9 | 1.3 | 2.3 | 1.6 | 1.6 |
| 8,000 | 1.3 | 3.9 | 1.3 | 1.6 | 1.6 | 1.6 |
| 10,000 | 1.2 | 2.8 | 1.3 | 1.4 | 1.6 | 1.6 |
| 15,000 | 1.2 | 1.6 | 1.3 | 1.2 | 1.6 | 1.6 |
| 20,000 | 1.2 | 1.3 | 1.3 | 1.3 | 1.6 | 1.6 |
| 30,000 | 1.2 | 1.2 | 1.3 | 1.3 | 1.6 | 1.6 |

AcousticFarField was computed for all 30 lengths; the tables list only the lengths computed with AC2D4. The error drops faster for longer reservoirs and larger damping. From 15 km on it reaches a floor independent of L (AC2D4 0.7 to 1.1 %, AcousticFarField 1.2 to 1.6 %), equal to the paper. The floor grows with the damping ratio because the stiffness-proportional damping of the numerical models matches the hysteretic damping of the analytical solution only at 3.7 Hz. The reason the errors for short reservoirs are smaller than in the paper is given under "[Differences from the Paper](#differences)" below.

AcousticFarField shows the same trend with one fifth of the AC2D4 elements. Allowing an error of about 2 %, 5 km (100 cells) is enough at 0.5 % damping, 3 km (60 cells) at 1 % and 2 km (40 cells) at 2 %.

## Pine Flat Dam

The upstream face of the Pine Flat dam, $121.92\,\mathrm{m}$ high with a $95.8\,\mathrm{m}$ base, is simplified as vertical, with a $100\,\mathrm{m}$ deep reservoir. The dam is meshed with plane strain elements CPE4 (10×17), with an elastic modulus of $34.45\,\mathrm{GPa}$, a Poisson's ratio of 0.2 and a density of $2480\,\mathrm{kg/m^3}$, and has Rayleigh damping with a 5 % damping ratio at $3.93\,\mathrm{Hz}$ and $8.13\,\mathrm{Hz}$. The base is fixed and the same earthquake is applied horizontally.

**Table C.6.5** Reservoir conditions for the Pine Flat Dam cases

| Case | Reservoir |
|---|---|
| AcousticFarField | 5 km long, 100 cells (50 m×10 m), sloshing surface (`Sloshing`), fluid damping ratio 0.5 %. Linked to the upstream face with `Boundary, NX, Solid, ..., UseConstraint`. |
| Added mass | Westergaard (1933) added masses lumped at the upstream face nodes. The compressibility of the water is ignored. |
| Dam alone | The reservoir is ignored. |

Linking the reservoir through separate inlet nodes tied to the upstream face by `NodeToSurface` (X|Y) and `Boundary, NX, Aligned` (`pine-flat-aligned.inp`) gives the same upstream-face displacements as the `UseConstraint` link, to the printed digits.

![](../../Case-Studies/media/C.6.4.png)
**Figure C.6.4** Crest Displacement of the Pine Flat Dam and Its Transfer Function to the Ground Displacement

**Table C.6.3** Peak Crest Displacement and Peaks of the Transfer Function

| Case | Peak displacement (mm) | Time (s) | Transfer function peaks (Hz) |
|---|---|---|---|
| AcousticFarField | 77.5 | 4.34 | 3.42, 7.60 |
| Added mass | 84.6 | 4.36 | 3.32, 6.84, 8.62 |
| Dam alone | 37.9 | 3.93 | 3.90, 7.88 |

The added-mass model gives a first peak frequency close to AcousticFarField, but its second peak is lower (6.84 Hz) and larger, and it overestimates the peak displacement by 9 %. It ignores the compressibility of the water and the radiation into the infinite domain, as in Figs. 12 and 13 of the paper.

## Differences from the Paper { #differences }

- The AC2D4Mx element of the paper is now `AcousticFarField`. The crest displacement of the coupled Pine Flat analysis differs by at most 1.6 % of the peak.
- In the paper, the ground motion was applied by giving the dam face and the far end, which had only pressure DOFs, to the shared-surface form of `AcousticSolidLink`. Since July 2022 this form leaves out faces without displacement DOFs, so the same input now ends with an error. This case models the rigid dam as a solid strip with all nodes fixed and links it with `UseConstraint`.
- The paper-era reservoir models also applied the ground motion at the far end, which increased the error for short reservoirs. This case applies no ground motion at the far end.
- The paper-era Pine Flat input skipped the first 0.1 s of the ground acceleration record, so the current responses occur 0.1 s later than in the paper.

## Input Files and Running

The inputs are in `Examples/C.6 Infinite Reservoir and Pine Flat Dam`. Copy the inputs and the ground acceleration file `RSN765_LOMAP_G01090.AT2` to a working folder, then run. The reservoir inputs take the length `<L>`, the number of elements along the length `<N>` and the fluid damping ratio `<XI>` as parameters.

```bat
hfAnalyzer reservoir-ac2d4.inp -p "<L>=5000, <N>=500, <XI>=0.01" -n 8 -s
hfAnalyzer reservoir-farfield.inp -p "<L>=5000, <N>=100, <XI>=0.01" -n 8 -s
hfAnalyzer pine-flat.inp -n 8 -s
```

`run-all.bat` runs every analysis of the tables above. `Result/dam-reservoir-results.xlsx` holds the error tables and the resultant force and crest displacement histories of the figures.

## References

- Cho, J.-R., Han, S.-W., Lee, J.H. (2021), Practical Numerical Model for Wave Propagation and Fluid-Structure Interaction in Infinite Fluid, *Journal of the Computational Structural Engineering Institute of Korea*, 34(6), 427-435. <https://doi.org/10.7734/COSEIK.2021.34.6.427>
- Cho, J.-R. (1998), Seismic Response Analysis of Dam-Reservoir System Considering the Interaction between the Flexible Dam and the Compressible Impound Water, Master's Thesis, Seoul National University.
- Westergaard, H.M. (1933), Water Pressures on Dams During Earthquakes, *Transactions of the American Society of Civil Engineers*, 98, 418-433.
- Guddati, M.N., Druskin, V., Vaziri Astaneh, A. (2016), Exponential Convergence through Linear Finite Element Discretization of Stratified Subdomains, *Journal of Computational Physics*, 322, 429-447.
