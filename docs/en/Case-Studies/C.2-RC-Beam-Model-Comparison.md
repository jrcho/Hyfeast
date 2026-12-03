# C.2 Flexural Response of an RC Beam: Model Comparison

**Experimental comparison.** LC1/LC2 RC beam measurements are compared with beam, 2D and 3D continuum models. The Excel load convention relative to the drawing's $P/2$ remains to be confirmed; current values are not classified as completed experimental validation.

## Specimen and models

The symmetric four-point-bending specimen spans 3,000 mm, is 200 mm wide and 300 mm deep. Support-to-load distances are 1,050 mm for LC1 and 600 mm for LC2.

**Table C.2.4** Element representations of the reinforced concrete beam

| Model | Representation |
|---|---|
| Beam | Full span, 16 B2D2H elements, original M2 concrete and reinforcement sections |
| 2D continuum | Half span, CPS4, 30×12 divisions, perfectly bonded embedded reinforcement |
| 3D continuum | Half span, C3D8, 30×12×4 divisions, perfectly bonded embedded reinforcement |

Primary continuum models include stirrups and load the top-surface nodes. Actual loading-plate/contact and three-dimensional stirrup confinement are not separately reproduced. The same specimen is compared across models; their concrete constitutive laws are not identical.

![](../../Case-Studies/media/C.2.1.png)
**Figure C.2.1** RC Beam Geometry and Model Assumptions

## Load–deflection comparison

**Table C.2.5** Experimental and computed load–deflection results for beam, 2D and 3D models

| Case | Experimental-record peak | Beam | 2D | 3D |
|---|---:|---:|---:|---:|
| LC1 | 25.773 kN | 30.688 kN | 27.705 kN | 28.599 kN |
| LC2 | 50.983 kN | 51.587 kN | 48.653 kN | 48.989 kN |

Loads use the current one-loading-point convention. RMSE intervals are 0–60 mm midspan deflection for LC1 and 0–40 mm for LC2. Eight top-loaded continuum cases with/without stirrups complete their prescribed ranges; reaction imbalance remains below 0.008%.

Differences in LC1 initial stiffness and post-peak response remain. Earlier stirrup, viscosity and compression-tail sensitivities are distinguished from current top-loaded results.

### All completed top-loaded cases

Two beam analyses and all eight continuum analyses with/without stirrups are included. Target loading-point displacements are 60 mm for LC1 and 40 mm for LC2. The peak locations below are **midspan deflections**, which differ from loading-point displacement. `nols` denotes Newton without line search in the 3D stirrup models.

**Table C.2.1** All Completed Beam and Top-Loaded Continuum Analyses

| Input | Peak one-point load (kN) | Midspan deflection at peak (mm) | Experimental RMSE (kN) | Increments / cutbacks |
|---|---:|---:|---:|---:|
| beam-lc1-m2 | 30.688 | 70.875 | 3.849 | 222 / 5 |
| solid2d-lc1-m2-ties-topload | 27.705 | 32.848 | 2.710 | 366 / 14 |
| solid2d-lc1-m2-topload | 26.543 | 11.924 | 9.670 | 624 / 20 |
| solid3d-lc1-m2-ties-nols-topload | 28.599 | 71.610 | 3.080 | 288 / 2 |
| solid3d-lc1-m2-topload | 28.004 | 70.170 | 3.014 | 342 / 8 |
| beam-lc2-m2 | 51.587 | 69.064 | 1.819 | 207 / 0 |
| solid2d-lc2-m2-ties-topload | 48.653 | 51.408 | 1.747 | 451 / 17 |
| solid2d-lc2-m2-topload | 36.464 | 9.070 | 23.564 | 524 / 23 |
| solid3d-lc2-m2-ties-nols-topload | 48.989 | 70.162 | 1.869 | 230 / 4 |
| solid3d-lc2-m2-topload | 48.279 | 49.671 | 1.831 | 321 / 8 |

The [full top-loading CSV](media/C.2-topload-results.csv) also contains final displacements, reaction imbalance, tensile/compressive plastic strains, compression damage and steel stresses. Dashed curve segments retain constant strength and damage beyond the final point of the original compression table.

![](../../Case-Studies/media/C.2.2.png)
**Figure C.2.2** LC1: Experiment, Beam and Continuum Models

![](../../Case-Studies/media/C.2.3.png)
**Figure C.2.3** LC2: Experiment, Beam and Continuum Models

## Material correspondence and elastic checks

M2 concrete uses modulus 29,164 MPa, Poisson ratio 0.2 and tensile strength 1.9701 MPa. The Maekawa tensile envelope is converted from total strain to the CDP plastic-strain coordinate.

$$
\sigma_t=f_t\left(\frac{f_t/E}{\varepsilon_t}\right)^{0.4},\qquad
\kappa_t=\varepsilon_t-\frac{\sigma_t}{E},\qquad D_t=0.
$$

Compression matches MPPCEnv/MPPCIE strength and residual strain. Initial yield strength is 16.156 MPa and peak strength is 40.39 MPa; the original table ends at total compressive strain 0.004. Constant-strength extension in CDP differs from the original MPPC zero-strength cutoff.

Uniaxial tension and compression each complete 513 increments. Maximum relative envelope errors are 0.5805% in tension and 0.0748% in compression; lateral stresses remain below $10^{-6}$ MPa. Bottom reinforcement retains area 235.6 mm², yield strength 418.68 MPa and post-yield slope 4,870.3 MPa. Top reinforcement retains area 398.2 mm² and perfect plasticity at 492.3 MPa.

![](../../Case-Studies/media/C.2.4.png)
**Figure C.2.4** Actual Uniaxial Responses and Original M2 Material Laws

Elastic checks compare the first increment of section-wide loading with transformed-section stiffness. Beam errors are +0.0030% for LC1 and +0.0023% for LC2. Continuum errors, including stirrup variants, range from −1.294 to −1.006% for LC1 and −1.101 to −0.830% for LC2. All values are preserved in the [uniaxial audit](media/C.2-material-audit.csv) and [ten initial elastic checks](media/C.2-elastic-check.csv).

## Completed section-wide loading analyses

Initial continuum models prescribed equal vertical displacement over the entire loading section. Materials, mesh and reinforcement match the top-loaded models, but the additional constraint differs. These are records of the initial model. The two beam analyses are shared with Table C.2.1.

**Table C.2.2** All Completed Continuum Analyses with Section-Wide Loading

| Input | Peak one-point load (kN) | Midspan deflection at peak (mm) | Experimental RMSE (kN) | Increments / cutbacks |
|---|---:|---:|---:|---:|
| solid2d-lc1-m2-ties | 28.226 | 67.423 | 2.895 | 342 / 9 |
| solid2d-lc1-m2 | 26.277 | 13.373 | 9.428 | 598 / 19 |
| solid3d-lc1-m2-ties-nols | 28.647 | 71.599 | 3.138 | 292 / 4 |
| solid3d-lc1-m2 | 28.061 | 68.566 | 2.970 | 588 / 8 |
| solid2d-lc2-m2-ties | 48.487 | 57.291 | 1.777 | 345 / 13 |
| solid2d-lc2-m2 | 38.005 | 9.499 | 24.421 | 471 / 16 |
| solid3d-lc2-m2-ties-nols | 49.029 | 63.787 | 1.890 | 259 / 7 |
| solid3d-lc2-m2 | 48.890 | 67.334 | 1.788 | 354 / 8 |

![](../../Case-Studies/media/C.2.5.png)
**Figure C.2.5** LC1: All Completed Models with Section-Wide Loading

![](../../Case-Studies/media/C.2.6.png)
**Figure C.2.6** LC2: All Completed Models with Section-Wide Loading

## LC1 viscosity and compression-tail sensitivity

Four additional 2D section-wide loading analyses all complete the target loading-point displacement of 60 mm. They reduce viscosity from $10^{-5}$ to $5\times10^{-6}$ or change only the compression tail. The cutoff approximation reduces strength from 22.7106 to 1.00975 MPa over total strain 0.004–0.00405, then holds it constant. This differs from complete zero-strength cutoff in the original MPPC law.

**Table C.2.3** Completed Viscosity and Compression-Tail Sensitivity Analyses

| Input | Peak load (kN) | Deflection at peak (mm) | Experimental RMSE (kN) | RMSE / maximum difference from base (kN) | Increments / cutbacks |
|---|---:|---:|---:|---:|---:|
| solid2d-lc1-m2-lowvisc | 26.886 | 16.022 | 9.906 | 1.879 / 7.013 | 502 / 20 |
| solid2d-lc1-m2-cutoff | 26.180 | 13.091 | 12.674 | 3.442 / 5.218 | 694 / 38 |
| solid2d-lc1-m2-ties-lowvisc | 28.033 | 67.085 | 2.790 | 0.148 / 0.316 | 477 / 26 |
| solid2d-lc1-m2-ties-cutoff | 27.620 | 31.693 | 2.478 | 1.041 / 2.281 | 441 / 33 |

Comparison covers 0–60 mm midspan deflection. Without stirrups, both viscosity and the compression tail differ substantially from the base curve. With stirrups, the viscosity effect is small, although compression-tail effects remain. These results do not describe sensitivity of the top-loaded models.

![](../../Case-Studies/media/C.2.7.png)
**Figure C.2.7** LC1 without Stirrups: Viscosity and Compression-Tail Sensitivity

![](../../Case-Studies/media/C.2.8.png)
**Figure C.2.8** LC1 with Stirrups: Viscosity and Compression-Tail Sensitivity

See the [complete section-loading and sensitivity results](media/C.2-section-results.csv), [differences without stirrups](media/C.2-sensitivity.csv) and [differences with stirrups](media/C.2-ties-sensitivity.csv).

## Fields at maximum converged load

Tensile equivalent plastic strain and compression damage are shown for all twenty completed continuum analyses. Each plot uses integration-point averages per element at that analysis's maximum converged load. The 3D plots use the element layer adjacent to the width center. These are not quantitative comparisons with experimental crack maps or crack widths.

### Top loading: LC1

![](../../Case-Studies/media/C.2.9.png)
**Figure C.2.9** LC1 Top Loading: 2D with Stirrups

![](../../Case-Studies/media/C.2.10.png)
**Figure C.2.10** LC1 Top Loading: 2D without Stirrups

![](../../Case-Studies/media/C.2.11.png)
**Figure C.2.11** LC1 Top Loading: 3D with Stirrups

![](../../Case-Studies/media/C.2.12.png)
**Figure C.2.12** LC1 Top Loading: 3D without Stirrups

### Top loading: LC2

![](../../Case-Studies/media/C.2.13.png)
**Figure C.2.13** LC2 Top Loading: 2D with Stirrups

![](../../Case-Studies/media/C.2.14.png)
**Figure C.2.14** LC2 Top Loading: 2D without Stirrups

![](../../Case-Studies/media/C.2.15.png)
**Figure C.2.15** LC2 Top Loading: 3D with Stirrups

![](../../Case-Studies/media/C.2.16.png)
**Figure C.2.16** LC2 Top Loading: 3D without Stirrups

### Section-wide loading: LC1

![](../../Case-Studies/media/C.2.17.png)
**Figure C.2.17** LC1 Section-Wide Loading: 2D with Stirrups

![](../../Case-Studies/media/C.2.18.png)
**Figure C.2.18** LC1 Section-Wide Loading: 2D without Stirrups

![](../../Case-Studies/media/C.2.19.png)
**Figure C.2.19** LC1 Section-Wide Loading: 3D with Stirrups

![](../../Case-Studies/media/C.2.20.png)
**Figure C.2.20** LC1 Section-Wide Loading: 3D without Stirrups

### Section-wide loading: LC2

![](../../Case-Studies/media/C.2.21.png)
**Figure C.2.21** LC2 Section-Wide Loading: 2D with Stirrups

![](../../Case-Studies/media/C.2.22.png)
**Figure C.2.22** LC2 Section-Wide Loading: 2D without Stirrups

![](../../Case-Studies/media/C.2.23.png)
**Figure C.2.23** LC2 Section-Wide Loading: 3D with Stirrups

![](../../Case-Studies/media/C.2.24.png)
**Figure C.2.24** LC2 Section-Wide Loading: 3D without Stirrups

### LC1 sensitivity

![](../../Case-Studies/media/C.2.25.png)
**Figure C.2.25** LC1 without Stirrups: Lower Viscosity

![](../../Case-Studies/media/C.2.26.png)
**Figure C.2.26** LC1 without Stirrups: Compression Cutoff

![](../../Case-Studies/media/C.2.27.png)
**Figure C.2.27** LC1 with Stirrups: Lower Viscosity

![](../../Case-Studies/media/C.2.28.png)
**Figure C.2.28** LC1 with Stirrups: Compression Cutoff

## Completed beam convergence-tolerance diagnostics

Two initial beam diagnostics using $10^{-4}$ for both relative force tolerances also terminate normally. Maximum reaction imbalances of 2.462% for LC1 and 0.249% for LC2 exclude them from the primary experimental comparison. These diagnostics were run with an earlier executable. Corresponding values for the current primary beam analyses are 0.0401% and 0.0262%.

**Table C.2.6** Peak load, deflection and reactions by convergence tolerance

| Diagnostic input | Peak one-point load (kN) | Midspan deflection at peak (mm) | Maximum reaction imbalance |
|---|---:|---:|---:|
| beam-loose/beam-lc1-m2 | 30.686 | 70.816 | 2.462% |
| beam-loose/beam-lc2-m2 | 51.587 | 69.064 | 0.249% |

Results are available in the [diagnostic summary](media/C.2-beam-loose.csv). To reproduce them, change `Force, 0.00001, 0.0001, 1` to `Force, 0.0001, 0.0001, 1` in the primary beam inputs. Normal termination does not establish reaction equilibrium. Interrupted strict-tolerance, inviscid and line-search runs are excluded from the completed-case count.

## Inputs and execution

The inputs are in `Examples/C.2 RC Beam Model Comparison/`.

1. Copy this folder to a working folder. Keep `M2.inp` alongside the other inputs.
2. Run the inputs in a window set up with `HyfeastCmd.bat`. `run-all.bat` runs the 24 inputs in turn, each in a folder named after the input. The full set took about 30 minutes while other cases were running at the same time.

    ```bat
    hfAnalyzer beam-lc1-m2.inp -n 4
    ```

3. Compare the CSV written by each run with the file of the same name in `Result/`. With the same executable the two files are identical. With another executable the increment counts can differ and the rows no longer line up, so compare the peak loads with the tables above.

    ```bat
    fc.exe Result\beam-lc1-m2.csv beam-lc1-m2.csv
    ```

`Result/` holds the analyzer outputs, executable hashes and summary CSVs. HDB files and logs are not retained.
