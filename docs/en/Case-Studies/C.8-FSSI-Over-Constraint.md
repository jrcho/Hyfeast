# C.8 Over-Constraint Handling in an FSSI Model

**Application.** This case compares Q-less sparse QR and block-wise Gauss elimination for handling over-constraints in a fluid–structure–soil interaction (FSSI) model. Table 1 of Cho et al. (2025) is recalculated with the current hfAnalyzer, and the implementation changes made since the paper are stated together with their effects. The over-constraint counts match the paper. Computation times are from a single run on the PC used to measure this case.

## Model

The FSSI model consists of a rectangular tank, the internal fluid, near-field soil and far-field soil. The geometry is fixed and only the element size changes. 100% is the reference mesh, 50–90% are coarser meshes and 110% is a finer mesh.

![](../../Case-Studies/media/C.8.1.png)
**Figure C.8.1** FSSI Model at (a) 50% and (b) 100% Mesh, with the Values Published in Cho et al. (2025), CC BY 4.0

Constraint equations arise at three interfaces. The counts below are for the 90% mesh.

**Table C.8.3** Constraint counts by interface on the 90% mesh

| Interface | Input | Equations at 90% mesh |
|---|---|---:|
| Fluid–tank wall | `WaterToTank` | 2,485 |
| Tank–near-field soil | `TankToSoil` | 7,335 |
| Far-field–near-field soil | `FarFieldToNearField` | 12,540 |

A tank corner node has one equation for each adjacent soil face, so two or three equations share the same node. Some of these equations become over-constraints.

## Comparison Conditions

The method is selected with `ConstraintHandler=QR` or `ConstraintHandler=Gauss` in `*Environment, TYPE=Control`. Seven meshes and two methods give 14 inputs. Each input performs constraint handling and one increment only (`Uniform,0.02,1`). The time is the `Result of constraint handling` value in the console output.

Three results are compared. The labels on this page have the following meanings.

- **Paper**: the values published in Cho et al. (2025)
- **beta.1**: the `v1.0.0-beta.1` executable used for the paper. It was rerun on the current PC so that it can be compared with the current code, because the paper used a different PC. This version does not support `Uniform`, so only the Step was changed to `EquiTime,0.02,1`.
- **Current code**: hfAnalyzer at the time this case was measured. It includes the changes listed under "[Differences from the Paper](#differences)" below.
- **Current PC**: the PC used to measure this case (CPU and memory in the table below). It is not the reader's PC. Times differ on another PC.

**Table C.8.4** Analysis conditions in the paper, earlier release and current version

| Item | Paper | beta.1 rerun | Current code |
|---|---|---|---|
| CPU | Intel Core i9-14900K | Intel Core Ultra 9 386H (16 cores) | Intel Core Ultra 9 386H (16 cores) |
| Memory | 128 GB | 64 GB | 64 GB |
| Runs | Average of 3 | 1 | 1 |
| Eigen | 3.4.0 (per beta.1) | 3.4.0 | 3.4.0 |
| Threads | No parallel processing | `-n 8`, OpenMP and MKL 8 | `-n 8`, OpenMP and MKL 8 |

The current PC runs Windows 11. Because each time is a single measurement, it includes run-to-run variation. For example, repeated 100% QR runs with the same algorithm ranged from about 19 to 32 s.

## Over-Constraint Counts

**Table C.8.1** Constraint Counts Shared by the Paper, beta.1 and the Current Code

| Mesh | DOFs | Constraints | Over-constraints | Slave DOFs |
|---:|---:|---:|---:|---:|
| 50% | 64,577 | 7,580 | 168 | 7,412 |
| 60% | 101,765 | 10,300 | 192 | 10,108 |
| 70% | 159,240 | 13,808 | 216 | 13,592 |
| 80% | 229,460 | 17,408 | 240 | 17,168 |
| 90% | 320,295 | 22,360 | 276 | 22,084 |
| 100% | 427,327 | 26,888 | 288 | 26,600 |
| 110% | 556,979 | 31,832 | 300 | 31,532 |

Gauss and QR in the current code match these values at all seven meshes. All 14 cases completed the increment.

These counts do not depend on the threshold. Singular values computed directly for the Gauss blocks with over-constraints are either below $10^{-12}$, corresponding to zero, or at least $10^{-3}$. The over-constraint count therefore stays the same for any threshold from $10^{-10}$ to $10^{-3}$. In small blocks with more equations than DOFs, the equations beyond the DOF count are also counted as over-constraints.

## Computation Time

**Table C.8.2** Constraint Handling Time in Seconds

| Mesh | Paper Gauss | Paper QR | beta.1 Gauss | beta.1 QR | Current Gauss | Current QR |
|---:|---:|---:|---:|---:|---:|---:|
| 50% | 1.84 | 3.07 | 2.56 | 3.76 | 2.72 | 1.78 |
| 60% | 4.89 | 5.95 | 7.24 | 7.70 | 6.49 | 3.07 |
| 70% | 10.16 | 11.48 | 13.98 | 14.67 | 13.53 | 4.84 |
| 80% | 20.85 | 21.03 | 30.85 | 26.92 | 29.04 | 8.88 |
| 90% | 42.79 | 38.72 | 60.60 | 47.54 | 61.22 | 13.93 |
| 100% | 68.45 | 60.73 | 95.76 | 90.57 | 115.82 | 19.40 |
| 110% | 127.84 | 97.36 | 246.86 | 170.14 | 180.36 | 27.57 |

Absolute paper times are not compared directly because the PC and the run procedure differ. On the current PC, beta.1 shows a trend similar to the paper: Gauss is faster on small meshes and QR is faster on large meshes.

![](../../Case-Studies/media/C.8.2.png)
**Figure C.8.2** Constraint Handling Time against the Number of Constraints on the Current PC, Single Run

Compared with beta.1 on the same PC, current QR takes 0.16–0.47 times as long and Gauss is similar at 0.73–1.21 times. As a result, QR is faster than Gauss at every mesh in the current code. The paper's conclusion that QR is advantageous on large meshes still holds, and the gap is larger. The earlier trend in which Gauss was faster or similar at 50–80% does not appear in the current code.

## Differences from the Paper { #differences }

The structure of the over-constraint algorithm is the same as in the paper, and the threshold is still $10^{-5}$. Three things have changed.

**Table C.8.5** Implementation changes since publication and their effects

| Part | At the time of the paper | Current code | Effect |
|---|---|---|---|
| Slave candidate selection (both methods) | Takes the largest-coefficient DOF in equation order | An equation whose largest DOF was already claimed by an earlier equation gets its candidate last | Repeated equations of the same node are removed first as over-constraints |
| Equation order passed to QR | Order of generation | Order in which candidates were taken | Unrelated equations are not mixed, so fill-in and QR time decrease |
| Gauss pivot | Largest value in the row | Largest value in both row and column (rook pivoting) | Multipliers are at most 1, so dependent rows are not judged independent |

- Why the candidate order is needed: without this change, a 90% QR run diverged in the first increment, because the equation connecting a tank node to the soil was effectively lost instead of a redundant one.
- Why the equation order is needed: Eigen's `SparseQR` always places the $k$-th pivot in row $k$. If the equation order and the candidate order differ, the reflections mix unrelated equations. At 90%, the nonzeros of R decreased from about 124 million to about 1.05 million.
- Why the Gauss pivot changed: choosing the pivot within the row alone allows large multipliers (up to 823 at 100%). Dependent rows that should be zero then remained at $2\times10^{-4}$ and were judged independent, so depending on the elimination order the 100% mesh could give 285 over-constraints. The description in Section 3.2 of the paper, which selects the largest entry in each row as the pivot, differs from the current code.

Which DOFs become slaves may differ from the paper. The solution should be the same as long as the same constraints are satisfied, but this case does not compare the time-history response of the FSSI model.

## Limitations

- Only one increment is calculated, so the dynamic response in the paper model is not compared. The model has the tank embedded 7.31 m; increasing the number of increments of the Step (`Uniform,0.02,1`) to 2670 gives the response to the $x$-direction El Centro earthquake. Changing the excavation depth of the soil block allows the responses for different embedment depths to be compared. The earthquake response of the same tank on the ground surface is in [C.9](C.9-FSSI-Rectangular-Tank.html).
- Pivots dropped by Gauss reach $8\times10^{-6}$, which is close to the $10^{-5}$ threshold. The smallest kept pivot is $1.3\times10^{-2}$.
- The beta.1 110% QR run terminated abnormally during analysis preparation after constraint handling. The tabulated count and time were printed before that point.

## Input Files and Execution

The inputs are in `Examples/C.8 FSSI Over-Constraint Handling`. Copy the analysis inputs and ground-motion files (`BaseMotion*.inp`) to a working folder, then run:

```bat
hfAnalyzer fssi100_QR.inp -n 8 -o result-QR
hfAnalyzer fssi100_Gauss.inp -n 8 -o result-Gauss
```

Use different `-o` names, because the same name overwrites the earlier HDB. The result files are large and take time to write even for one increment. A single 50% QR run wrote more than 1 GB of CSV and HDB files and did not finish within 30 s.

`run-all.bat` runs the 14 inputs in turn, each in a folder named after the input. `Result/constraint-handling-results.csv` holds the values in the two tables, and `Result/block-singular-values.csv` holds the singular-value check.

## References

- Cho, J.-R., Cho, K., Yoon, H., Rhee, D.S., Lee, J.H. (2025), Application of the Q-Less QR Factorization to Resolve Sparse Linear Over-Constraints, Applied Sciences, 15, 13059. <https://doi.org/10.3390/app152413059>
