# C.1 Fracture of a Plain Concrete Notched Beam

**Experimental comparison.** CDP predictions for the plain concrete beams of Hoover et al. (2013) are compared with load–measured-opening curves. Material values from Hoover & Bažant (2014) were identified using the same experimental family and are used without further calibration. This is not independent validation against a new experimental family.

## Model and comparisons

The CPS4 three-point-bending model includes support/loading blocks and a 1.5 mm-wide notch. Size, notch depth, mesh, increment and viscosity variants are assessed around the Ba baseline. Self-weight is omitted.

**Table C.1.2** Peak-load and curve errors by beam and notch depth

| Group | Depth | Relative notch depth | Peak-load error | Curve NRMSE |
|---|---:|---:|---:|---:|
| Ba | 215 mm | 0.30 | −2.11% | 2.62% |
| Ca | 93 mm | 0.30 | −4.48% | 3.22% |
| Aa | 500 mm | 0.30 | +1.64% | 6.03% |
| Bb | 215 mm | 0.15 | −3.04% | 1.52% |

Experimental curves are extracted from vector lines in Figure 8; peak loads use repeated-specimen averages from Table 5. Curve NRMSE uses the experimental mean over the common measured-opening interval. Gauge lengths are 25.4 mm for Ba/Aa, 12.7 mm for Ca and 137 mm for Bb. Nodal displacements are interpolated at the same measurement locations.

![](../../Case-Studies/media/C.1.1.png)
**Figure C.1.1** Hoover Ba Model and Notch Mesh

![](../../Case-Studies/media/C.1.2.png)
**Figure C.1.2** Experimental and Calculated Load–Opening Curves

## Scope of results

One material check and eight beam runs reach the prescribed loading displacement. Baseline/fine-mesh changes are +0.62% in peak load and +1.62% in external work. The initial rectangular mesh has −12.16% peak-load error and is retained to show element-shape/characteristic-length effects.

Initial stiffness remains 6.68–12.81% above the experimental value. This monotonic tensile-fracture case does not establish general accuracy for compression softening, cyclic loading or local crack patterns.

## Inputs and execution

The inputs are in `Examples/C.1 Plain Concrete Notched Beam/`. ba-medium is the reference.

1. Copy this folder to a working folder.
2. Run the inputs in a window set up with `HyfeastCmd.bat`. `run-all.bat` runs the 9 inputs in turn, each in a folder named after the input. The full set took about 83 minutes while other cases were running at the same time, and the longest input, aa-predict, took about 35 minutes.

    ```bat
    hfAnalyzer ba-medium.inp -n 4
    ```

3. Compare the CSV written by each run with the file of the same name in `Result/`. With the same executable the two files are identical. With another executable the increment counts can differ and the rows no longer line up, so compare the peak loads with the table below.

    ```bat
    fc.exe Result\ba-medium.csv ba-medium.csv
    ```

**Table C.1.1** Expected Peak Load of Each Run

| Input | Peak load (kN) | Opening at peak (mm) | Increments |
|---|---:|---:|---:|
| ba-medium | 6.314 | 0.0398 | 257 |
| ba-coarse | 5.666 | 0.0337 | 257 |
| ba-fine | 6.353 | 0.0395 | 554 |
| ba-halfstep | 6.319 | 0.0399 | 505 |
| ba-lowvisc | 6.305 | 0.0398 | 329 |
| ca-predict | 3.421 | 0.0264 | 257 |
| aa-predict | 11.147 | 0.0580 | 1069 |
| bb-predict | 9.185 | 0.0289 | 503 |

`Result/` holds the analyzer outputs and the curve and summary CSVs. HDB files and logs are not retained.
