# C.9 Earthquake Response of a Rectangular Liquid Storage Tank on Flexible Soil

**Application.** The fluid-structure-soil interaction of a rectangular liquid storage tank on flexible soil is computed in the time domain. The soil far field is modeled with Simple PMDL and PMDL using `*Constraint, Type=FarField`, and the seismic input is a DRM load. The results for the three far-field configurations are compared with Table 1 (impulsive and convective mode frequencies) and Table 2 (maximum and minimum wall displacement) of Lee et al. (2020).

## Model

The tank and the water are those of the reference model SR-FR of [C.7](C.7-Nonconformal-FSI-Tank.html). The $19.6\times58.8\times11.2\,\mathrm{m}$ water is meshed with 13,200 AC3D8 elements and the $1.2\,\mathrm{m}$ thick tank, $20.8\times60\times14.3\,\mathrm{m}$ at its mid-surface, with 3,716 S4F elements. The water has a density of $1000\,\mathrm{kg/m^3}$ and a bulk modulus of $2.1904\,\mathrm{GPa}$; the tank has an elastic modulus of $20.776\,\mathrm{GPa}$, a Poisson's ratio of 0.17 and a density of $2300\,\mathrm{kg/m^3}$. As in the paper, the bottom slab is rigid; it is approximated by the same shell with an elastic modulus 1000 times larger. The free surface includes sloshing through `AcousticImpedance` with $a=1/g$, and the water is linked to the tank with `UseConstraint` of `AcousticSolidLink`.

The soil is a single layer of thickness $H=20.364\,\mathrm{m}$ on rigid bedrock, with a density of $2000\,\mathrm{kg/m^3}$ and a Poisson's ratio of 0.333. The shear wave velocity $V_s$ is 200, 500, 1000 or 2000 m/s, and the elastic modulus is $E=2\rho V_s^2(1+\nu)$. The $41.6\times80.8\,\mathrm{m}$ near-field soil is meshed with 64,000 C3D8 elements ($40\times80\times20$), and the tank bottom is tied to the ground surface with `NodeToSurface`. In the rigid-soil model the tank bottom is fixed.

**Table C.9.1** Soil Properties

| $V_s$ (m/s) | $E$ (GPa) | $f_0=V_s/4H$ (Hz) |
|---|---|---|
| 200 | 0.2133 | 2.455 |
| 500 | 1.333 | 6.138 |
| 1000 | 5.332 | 12.28 |
| 2000 | 21.33 | 24.55 |

![](../../Case-Studies/media/C.9.1.png)
**Figure C.9.1** Section of the Tank and Soil at $y=0$ with Simple PMDL (Far-Field Width Drawn Out of Scale)

The far field is attached to the four sides of the near field with `*Constraint, Type=FarField` and divided into 20 vertical layers. All configurations use `RigidBedrock`. Simple PMDL uses viscous boundaries at the outer ends. PMDL requires a fixed scattered base, so Simple PMDL is also run with a fixed scattered base to compare the formulations under the same base condition. The base condition affects the wall displacement histories more than the formulation does. The three configurations in Table C.9.2 are used for each $V_s$. In the parameter set names, replace `<v>` with the velocity from Table C.9.1 (200, 500, 1000, or 2000). The hfStudio mesh shows the near-field soil only.

**Table C.9.2** Far-Field Configurations

| Formulation | Far cells per direction | Scattered base condition | Parameter set |
|---|---|---|---|
| Simple PMDL | 10 cells, 16 m each | `FreeScatteredBase` | `Vs<v>` |
| Simple PMDL | 10 cells, 16 m each | `FixedScatteredBase` | `Vs<v>-Fixed` |
| PMDL | PMDL starts after one 16 m cell | `FixedScatteredBase` | `Vs<v>-PMDL` |

![](../../Case-Studies/media/C.9.2.png)
**Figure C.9.2** Model in hfStudio with the Elements at $y\le0$ Hidden, Colored by Section; Red Is the Back Face of the Shells

The seismic input applies the north-south, east-west and vertical components of the 1940 El Centro earthquake (peaks 3.08, 2.10 and $1.90\,\mathrm{m/s^2}$) in the $x$, $y$ and $z$ directions. In the soil models the bedrock motion enters at vertical incidence through `Direct, 2` of `*Load, Type=DRM`, and the effective boundary loads are computed in the frequency domain before the analysis (`Preprocess`). Padding the record with zeros to a 100 s (5000-value) acceleration function makes the period of the inverse FFT sufficiently longer than the analysis time. The rigid-soil model applies the same accelerations with `SeismicRelative`.

The time step is $0.02\,\mathrm{s}$ and the analysis time $53.4\,\mathrm{s}$. The tank has Rayleigh damping with a 5 % damping ratio at $3.436\,\mathrm{Hz}$ and $7.297\,\mathrm{Hz}$, and the near-field soil and the far field have stiffness-proportional damping with a 5 % damping ratio at $f_0$. The water is undamped.

The observed quantities follow the paper. The wall displacement $u$ is the $x$ displacement at the top of the long wall (the wall at the larger $x$) at its center, minus the parts due to the horizontal translation and the rotation of the bottom slab. The rotation is the difference of the vertical displacements at the bottoms of the two walls in the same section, divided by the width of $20.8\,\mathrm{m}$. The sloshing height is the dynamic pressure at the free surface at $x=9.8\,\mathrm{m}$, $y=29.4\,\mathrm{m}$ divided by $\rho g$. As in the paper, frequencies are the peaks of the 8192-point FFT magnitude of the histories.

## Results

**Table C.9.3** Maximum and Minimum Wall Displacement (mm)

| $V_s$ (m/s) | Far field | Max | Paper | Difference (%) | Min | Paper | Difference (%) |
|---|---|---|---|---|---|---|---|
| 200 | Simple PMDL (free) | 184.8 | 221.3 | −16.5 | −190.3 | −222.1 | −14.3 |
| 200 | Simple PMDL (fixed) | 213.5 | 221.3 | −3.5 | −216.4 | −222.1 | −2.6 |
| 200 | PMDL | 212.9 | 221.3 | −3.8 | −216.5 | −222.1 | −2.5 |
| 500 | Simple PMDL (free) | 78.3 | 82.4 | −5.0 | −88.9 | −90.8 | −2.0 |
| 500 | Simple PMDL (fixed) | 82.6 | 82.4 | +0.2 | −86.9 | −90.8 | −4.3 |
| 500 | PMDL | 82.6 | 82.4 | +0.2 | −86.9 | −90.8 | −4.3 |
| 1000 | Simple PMDL (free) | 53.4 | 47.8 | +11.7 | −59.3 | −57.2 | +3.7 |
| 1000 | Simple PMDL (fixed) | 53.4 | 47.8 | +11.6 | −57.4 | −57.2 | +0.4 |
| 1000 | PMDL | 53.4 | 47.8 | +11.7 | −57.4 | −57.2 | +0.3 |
| 2000 | Simple PMDL (free) | 46.9 | 37.8 | +24.1 | −54.9 | −49.4 | +11.1 |
| 2000 | Simple PMDL (fixed) | 46.8 | 37.8 | +23.7 | −54.7 | −49.4 | +10.7 |
| 2000 | PMDL | 46.8 | 37.8 | +23.7 | −54.7 | −49.4 | +10.7 |
| Rigid soil | - | 45.3 | 46.4 | −2.4 | −50.8 | −52.7 | −3.7 |

![](../../Case-Studies/media/C.9.3.png)
**Figure C.9.3** Wall Displacement Histories for Simple PMDL with Free (Blue) and Fixed (Orange) Scattered Bases and PMDL (Dashed Green, Overlapping Fixed-Base Simple PMDL). Dashed Red Lines Mark the Extrema in Table 2 of the Paper.

In Table C.9.3, the maximum and minimum displacements on rigid soil agree with the paper within 4 %. For all three far-field configurations, wall displacements grow as the soil softens and agree with the paper within 5 % at $V_s=500\,\mathrm{m/s}$. At $V_s=200\,\mathrm{m/s}$, the differences from the paper for the maximum and minimum are −16.5 % and −14.3 % for free-base Simple PMDL, −3.5 % and −2.6 % for fixed-base Simple PMDL, and −3.8 % and −2.5 % for PMDL. As $V_s$ increases, the displacements in this case approach the rigid-soil values. In the paper, the maximum displacement at $V_s=2000\,\mathrm{m/s}$ is 19 % below its rigid-soil value. The maximum displacement in this case exceeds the paper's by about 12 % at $V_s=1000\,\mathrm{m/s}$ and 24 % at $V_s=2000\,\mathrm{m/s}$.

The largest absolute differences between the PMDL and fixed-base Simple PMDL wall displacement histories, divided by the peak absolute displacement of fixed-base Simple PMDL, are 1.05 %, 0.23 %, 0.12 %, and 0.03 % at $V_s=200$, 500, 1000, and 2000 m/s, respectively. Comparing the free- and fixed-base Simple PMDL histories with the same measure gives 52.1 %, 15.2 %, 5.2 %, and 1.0 %. The effect of the base condition decreases as the soil stiffens.

With an elastic shell bottom slab, the maximum displacement at $V_s=2000\,\mathrm{m/s}$ becomes 65.8 mm, 45 % larger than on rigid soil. Only the translational degrees of freedom of the slab nodes are tied to the soil, so the slab bends and restrains the rotation of the wall bottom less. Releasing only the rotational fixity of the bottom in the rigid-soil model gives 63.1 mm. A comparison with the paper therefore requires the rigid bottom slab.

**Table C.9.4** Peak Frequencies of the Wall Displacement (Hz)

| $V_s$ (m/s) | Far field | Two largest peaks (largest first) | Peaks near the paper values | Paper Table 1 |
|---|---|---|---|---|
| 200 | Simple PMDL (free) | 2.460, 2.502 | 2.502 | 2.502 |
| 200 | Simple PMDL (fixed), PMDL | 2.209, 2.161 | 2.502 | 2.502 |
| 500 | Simple PMDL (free) | 2.661, 2.844 | 3.070, 5.933 | 3.076, 5.933 |
| 500 | Simple PMDL (fixed), PMDL | 2.844, 2.661 | 3.070, 5.933 | 3.076, 5.933 |
| 1000 | All three configurations | 2.844, 2.795 | 3.070 | 3.076 |
| 2000 | All three configurations | 2.844, 2.795 | 3.070 | 3.076 |
| Rigid soil | - | 2.844, 2.795 | 3.070 | 3.064 |

![](../../Case-Studies/media/C.9.4.png)
**Figure C.9.4** Wall Displacement FFT Magnitudes Scaled to Their Respective Maxima for Simple PMDL with Free (Blue) and Fixed (Orange) Scattered Bases and PMDL (Dashed Green, Overlapping Fixed-Base Simple PMDL). Red Triangles Mark the Frequencies in Table 1 of the Paper.

In Table C.9.4, the two largest peaks at $V_s=200\,\mathrm{m/s}$ are 2.460 and 2.502 Hz for the free base and 2.209 and 2.161 Hz for both fixed-base configurations. All three configurations have a local peak at the paper's 2.502 Hz. It reaches 47 % of the largest peak for fixed-base Simple PMDL and 48 % for PMDL. At $V_s=500\,\mathrm{m/s}$, the 2.661 and 2.844 Hz peaks exchange rank when the base is fixed, and all three configurations have a local peak at the paper's 5.933 Hz. For $V_s\ge1000\,\mathrm{m/s}$ and rigid soil, the two largest peaks are 2.844 and 2.795 Hz, close to the natural frequencies of 2.791 and 2.871 Hz for the same tank in [C.7](C.7-Nonconformal-FSI-Tank.html). For $V_s\ge500\,\mathrm{m/s}$ and rigid soil there is also a local peak at 3.070 Hz, close to the paper's 3.064 and 3.076 Hz. The FFT of the input north-south acceleration also has peaks at 3.07 Hz and 5.93 Hz, so frequencies picked only from the FFT peaks of the response are affected by the input record.

The sloshing height has convective peaks at 0.0854 Hz and 0.1892 Hz for all three far-field configurations and rigid soil, close to the paper's 0.0855 Hz and 0.195 Hz ($V_s=200\,\mathrm{m/s}$). The peak absolute sloshing height ranges from 1.21 to 1.28 m.

## Differences from the Paper

- The water of the paper is a user element assuming incompressibility; the water of this case is compressible AC3D8 with a bulk modulus of $2.1904\,\mathrm{GPa}$.
- The near-field soil of the paper is divided $84\times42\times20$; this case uses $40\times80\times20$.
- The paper does not state the damping of the soil. This case uses 5 % at $f_0$.

## Input Files and Running

The inputs are in `Examples/C.9 FSSI Rectangular Tank`. Copy the inputs and the ground acceleration `ElCentro3.inp` to a working folder. Pass a `*Parameter` name from Table C.9.2 to `-p` when running `tank-surface.inp`. For example, use `Vs500`, `Vs500-Fixed`, or `Vs500-PMDL` at $V_s=500\,\mathrm{m/s}$. The following commands run the rigid-soil model and the PMDL model at $V_s=500\,\mathrm{m/s}$.

```bat
hfAnalyzer tank-rigid.inp -n 8 -s
hfAnalyzer tank-surface.inp -p "Vs500-PMDL" -n 8 -s
```

The histories are written to `tank-rigid.csv` and `tank-surface-<name>.csv` (for example `tank-surface-Vs500-PMDL.csv`). `run-all.bat` runs the rigid-soil model and the twelve soil models in sequence. In a measured batch with `-n 8` and up to two analyses running at a time, the rigid-soil run took 5 minutes 34 seconds. Runs took about 66–95 minutes each for free-base Simple PMDL, 73–76 minutes for fixed-base Simple PMDL, and 113–118 minutes for PMDL. `Result/tank-fssi-results.xlsx` holds the list of models, the histories of the wall displacement and the sloshing height, and the values of Tables 1 and 2 of the paper.

## References

- Lee, J.H., Cho, J.-R., Han, S.-W. (2020), Time-Domain Earthquake Response Analysis of Rectangular Liquid Storage Tank Considering Fluid-Structure-Soil Interaction, *Journal of the Computational Structural Engineering Institute of Korea*, 33(6), 383-390. <https://doi.org/10.7734/COSEIK.2020.33.6.383>
- Lee, J.H. (2018), Practical Numerical Model for Nonlinear Analyses of Wave Propagation and Soil-Structure Interaction in Infinite Poroelastic Media, *Journal of the Earthquake Engineering Society of Korea*, 22(7), 379-390.
