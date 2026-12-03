# C.3 Experimental Comparison of the Earij U2 RC Beam

**Experimental comparison.** The U2 specimen tested by Alfano et al. (2012) is assessed using the data reported by Earij et al. (2017). The 2D plane-stress model uses perfectly bonded embedded reinforcement and tensile stress–strain inputs. Intermediate unloading/reloading is omitted; only the monotonic loading envelope is compared. Residual deflection and unloading stiffness are outside scope.

## Model and materials

The beam spans 2,600 mm, has an overall length of 2,760 mm, width of 150 mm and depth of 300 mm. Loading points are 600 mm apart. The half-span CPS4 model connects surface support/loading nodes to reference nodes with free rotation.

Concrete modulus is 26 GPa, converted compressive strength 15.512 MPa and tensile strength 1.8 MPa. Reinforcement uses 205 GPa modulus and 380 MPa yield stress with perfect plasticity. Hordijk tensile curves are converted to mesh-specific plastic-strain coordinates. Strain input does not automatically account for element length.

![](../../Case-Studies/media/C.3.1.png)
**Figure C.3.1** U2 Beam, Reinforcement and Medium Mesh

## Experiment, published analysis and current results

Total experimental load is twice the absolute half-span loading-point reaction. Peak errors use the reported experimental peak of 60.5 kN; curve errors use the loading envelope extracted from Figure 13(b).

**Table C.3.6** Load–deflection errors by concrete element and viscosity

| Input | Concrete elements | Viscosity | Peak total load | Peak error | Curve NRMSE |
|---|---:|---:|---:|---:|---:|
| u2-medium | 696 | $10^{-5}$ | 57.586 kN | −4.82% | 3.00% |
| u2-medium-stable | 696 | $10^{-4}$ | 57.834 kN | −4.41% | 3.28% |
| u2-fine-stable | 2,784 | $10^{-4}$ | 58.274 kN | −3.68% | 2.78% |

All three calculations complete the prescribed loading displacement. Published EX.STR curve NRMSE, calculated on the same basis, is 2.47%. The published model is 3D with cyclic loading; the current model is 2D with monotonic loading. Comparison is limited to their common loading path.

Peak-load changes from mesh and viscosity variations are +0.76% and +0.43%, respectively. Early-response discrepancies remain despite small overall curve errors; response beyond the final compression input point includes extrapolation assumptions. These results do not establish local crack/crushing convergence or zero-viscosity behavior.

![](../../Case-Studies/media/C.3.2.png)
**Figure C.3.2** U2 Experiment, Published EX.STR and Current CDP Results

## Input conversion and material-point checks

Hordijk tensile softening uses fracture energy 0.0353542 N/mm. Crack opening is divided by the medium/fine mesh lengths of 25/12.5 mm and converted to the current CDP plastic-strain coordinate.

$$
\varepsilon_t^{ck}=\frac{w}{h},\qquad
d_t=1-\frac{\sigma_t}{f_t},\qquad
\kappa_t=\varepsilon_t^{ck}-\frac{d_t}{1-d_t}\frac{\sigma_t}{E}.
$$

Compression is likewise converted from the published inelastic strain and damage to plastic strain. Residual tensile strength is 1% and the damage cap is 0.99. Maximum stress differences between material-point responses and transformed curves are 0.0000552 MPa in tension and 0.000829 MPa in compression. Reaction-derived stress differences are 0.0000733 and 0.000733 MPa, respectively. A separate steel material-point calculation confirms a 380 MPa plateau after yield.

![](../../Case-Studies/media/C.3.3.png)
**Figure C.3.3** Transformed Tensile and Compressive Laws and Actual Material-Point Responses

Compression strength/damage from published Figure 7 and experimental data from Figure 13(b) are preserved with axis calibrations. The reported experimental peak of 60.5 kN differs from the approximately 59.59 kN peak traced from the figure. The published 46.1 kN marks unloading initiation, not first cracking.

![](../../Case-Studies/media/C.3.4.png)
**Figure C.3.4** Digitized Source Curves and Axis Calibration

## Complete records of the three structural analyses

All cases reach loading-point displacement −26.5 mm. Deflections below are measured at the concrete midspan bottom and differ from loading-point displacement. Times describe the executable and environment used for the original calculations.

**Table C.3.1** Peak, Final State and Execution Records

| Input | Midspan deflection at peak (mm) | Final midspan deflection (mm) | Final total load (kN) | Increments | Analysis time |
|---|---:|---:|---:|---:|---:|
| u2-medium | 8.981 | 28.201 | 56.606 | 762 | 59.810 s |
| u2-medium-stable | 9.678 | 32.056 | 56.112 | 492 | 32.440 s |
| u2-fine-stable | 14.232 | 31.467 | 56.694 | 698 | 180.408 s |

Comparing the current analyses with the experimental loading envelope over 0–27.5 mm at 0.1 mm spacing gives RMSEs of 1.814, 1.981 and 1.680 kN. NRMSE divides RMSE by the reported 60.5 kN peak, giving 2.998, 3.275 and 2.777%. The earlier table that also includes EX.STR uses the common interval 0–27.4 mm, resulting in slightly different values.

![](../../Case-Studies/media/C.3.5.png)
**Figure C.3.5** All Three Completed U2 Analyses: Full and Initial Loading Responses

### Mesh and viscosity sensitivity

**Table C.3.2** Mesh and Viscosity Sensitivity over 0–27.5 mm

| Variation | Peak-load change | NRMSE between curves | Load–deflection area change |
|---|---:|---:|---:|
| 25 mm, viscosity $10^{-5}\to10^{-4}$ | +0.431% | 0.511% | +0.004% |
| Viscosity $10^{-4}$, 25→12.5 mm | +0.761% | 1.370% | +1.473% |

Global response changes are small between the medium/fine meshes at viscosity $10^{-4}$, but maximum local compression plastic strains differ: 0.01339 versus 0.04325. Fine-mesh $10^{-5}$ and medium-mesh $10^{-6}$ runs were interrupted because of long computation times and are excluded from completed results.

### Initial-response and published-analysis errors

**Table C.3.3** Errors Recomputed on the Common 0–27.4 mm Loading Envelope

| Analysis | Overall RMSE (kN) | NRMSE | 0–5 mm RMSE (kN) | 8–27.4 mm RMSE (kN) |
|---|---:|---:|---:|---:|
| Earij EX.STR | 1.497 | 2.474% | 1.102 | 1.566 |
| u2-medium | 1.815 | 3.000% | 1.673 | 1.915 |
| u2-medium-stable | 1.982 | 3.276% | 1.822 | 2.096 |
| u2-fine-stable | 1.682 | 2.781% | 2.449 | 1.433 |

The reported EX.STR peak is 58.1 kN; the extracted curve peaks at approximately 58.015 kN. These errors are recalculated using the same experimental curve and interval, rather than reported by the paper. Pointwise errors below show that a small overall NRMSE does not imply a small error at every point.

**Table C.3.4** Pointwise Load Error against the Experiment

| Midspan deflection (mm) | Earij EX.STR | u2-medium | u2-medium-stable | u2-fine-stable |
|---|---:|---:|---:|---:|
| 1 | +7.51% | +15.78% | +17.75% | +24.44% |
| 3 | −0.34% | +3.45% | +3.77% | +6.58% |
| 5 | −2.44% | −0.48% | +0.17% | +1.57% |
| 8 | −4.07% | −1.97% | −1.61% | −1.09% |
| 12 | −2.08% | −2.45% | −2.35% | −1.26% |
| 20 | −1.34% | −2.92% | −3.34% | −1.72% |
| 27 | −3.61% | −3.68% | −4.41% | −3.10% |

Peak loads and overall loading curves are comparable to the published analysis. The published curve is closer over 0–5 mm, whereas the current fine mesh is closer after 8 mm. Small decimal differences do not establish superiority given line thickness and coordinate-extraction uncertainty.

![](../../Case-Studies/media/C.3.6.png)
**Figure C.3.6** Published Figure 13(b) and Extracted EX.STR Curve

## Steel yield, damage fields and compression-table limits

Across all frames, the maximum sum of loading/support reactions normalized by peak loading-point reaction is below 0.0004%. Support vertical displacements and plane-stress conditions were checked; bottom steel stresses do not exceed 380 MPa.

**Table C.3.5** First Local Steel Yield and Compression-Table Extrapolation

| Input | First local steel yield: deflection / total load (mm / kN) | First compression-table exceedance (mm) | NRMSE before exceedance | Maximum compression plastic strain |
|---|---:|---:|---:|---:|
| u2-medium | 7.354 / 56.704 | 13.022 | 2.594% | 0.01214 |
| u2-medium-stable | 7.279 / 56.814 | 14.090 | 2.554% | 0.01339 |
| u2-fine-stable | 7.224 / 56.808 | 9.534 | 3.300% | 0.04325 |

The compression input ends at plastic strain approximately 0.002965, beyond which strength and damage remain constant. Some fine-mesh integration points exceed this limit before peak load, so its peak also includes this extension assumption. Pre-exceedance NRMSEs cover different interval lengths. First local exceedance does not establish crushing of the whole beam.

![](../../Case-Studies/media/C.3.7.png)
**Figure C.3.7** Tensile and Compressive Damage at the Medium-Mesh Peak Load

The damage plot shows maximum integration-point values per element at the u2-medium peak. It is not a quantitative comparison with experimental crack widths or maps. Conclusions concern perfect bond, 2D geometry and monotonic loading; they do not extend to residual deflection, unloading stiffness or local crushing convergence.

## Complete numeric data

- [Completed-analysis summary](media/C.3-validation-summary.csv), [all-frame equilibrium/material checks](media/C.3-frame-checks.csv), [pointwise experimental errors](media/C.3-point-errors.csv)
- [Mesh/viscosity sensitivity](media/C.3-sensitivity.csv), [errors on the published-analysis comparison basis](media/C.3-reference-comparison.csv), [pointwise published/current comparisons](media/C.3-reference-points.csv)
- [Material-point checks](media/C.3-material-point-check.csv)

Full time, midspan deflection, total load, steel stress, compression strain and damage histories are in u2-medium-curve.csv, u2-medium-stable-curve.csv and u2-fine-stable-curve.csv in the Result folder of the case. HDBs and logs are not preserved; these CSVs were computed with executable SHA-256 `8dc833d41713e07a568026622038f57ba37dba3e48a5ce6f66fcc099cc1a16ff`.

## Inputs and execution

The inputs are in `Examples/C.3 Earij U2 RC Beam/`.

1. Copy this folder to a working folder.
2. Run the inputs in a window set up with `HyfeastCmd.bat`. `run-all.bat` runs the 5 inputs in turn, each in a folder named after the input. The full set took about 5 minutes while other cases were running at the same time.

    ```bat
    hfAnalyzer u2-medium.inp -n 4
    ```

3. Compare the CSV written by each run with the file of the same name in `Result/`. With the same executable the two files are identical. With another executable the increment counts can differ and the rows no longer line up, so compare the peak total loads with the tables above.

    ```bat
    fc.exe Result\u2-medium.csv u2-medium.csv
    ```

`Result/` holds the analyzer outputs and the curve and summary CSVs. HDB files and logs are not retained.
