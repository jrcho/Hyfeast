# Case Studies

Case Studies collect analyses of full-scale structures and test specimens, along with numerical-method applications combining materials, boundary conditions and solution strategies. Unlike [Verification](../Verification/Overview.html), which compares small problems with analytical solutions, published solutions, or results from other programs, these cases describe the application of modeling and analysis methods. For step-by-step input guidance, see [Tutorials](../Tutorials/Overview.html).

## Comparison Basis

The first paragraph of each case states what the results are compared with, using one of the following labels.

**Table C.0.1** Comparison criteria used in the case studies

| Label | Meaning |
| --- | --- |
| Test comparison | Results are compared with test or field measurements. The tests used to determine material parameters are stated separately from the tests used for comparison. |
| Application | Shows the modeling approach and analysis results, including numerical-method comparisons based on preserved paper results. |

## Numbering and Input Files

Cases are numbered C.1, C.2, and so on. Input files are placed in folders named `C.n English Title` under `Examples/`.

## Case List

**Table C.0.2** Comparison targets and input folders by case

| Case | Comparison | Input folder |
|---|---|---|
| [C.1 Plain Concrete Notched Beam](C.1-Concrete-Beam-Fracture.html) | Hoover load–opening curves and size/notch variations | C.1 Plain Concrete Notched Beam |
| [C.2 RC Beam Model Comparison](C.2-RC-Beam-Model-Comparison.html) | LC1/LC2 experiments, beam, 2D and 3D models | C.2 RC Beam Model Comparison |
| [C.3 Earij U2 RC Beam](C.3-RC-Beam-Earij-U2.html) | U2 loading envelope and published EX.STR analysis | C.3 Earij U2 RC Beam |
| [C.4 Yu Group 1 RC Beam](C.4-RC-Beam-Yu-Group-1.html) | Intact-beam static flexure test with a beam model and a CDP solid model | C.4 Yu Group 1 RC Beam |
| [C.5 KTX Moving Load on High-Speed Railway Concrete Girder Bridges](C.5-Concrete-Girder-Railway-Bridge.html) | Natural frequencies and maximum acceleration, deflection and twist by speed of the 2024 re-analysis, checked against the Railway Design Standard (2011) | C.5 High-Speed Railway Concrete Girder Bridge |
| [C.6 Far-Field Models of a Semi-Infinite Reservoir and Dam-Reservoir Interaction](C.6-Infinite-Reservoir-Dam.html) | Errors against the analytical solution in Table 1 of the paper and the added-mass comparison for the Pine Flat dam | C.6 Infinite Reservoir and Pine Flat Dam |
| [C.7 Fluid-Structure Interface on Nonconformal Meshes](C.7-Nonconformal-FSI-Tank.html) | Natural frequencies and earthquake response in Tables 2 to 7 of the paper, against a conformal reference model | C.7 Nonconformal FSI Rectangular Tank |
| [C.8 FSSI Over-Constraint Handling](C.8-FSSI-Over-Constraint.html) | Over-constraint counts in Table 1 of the paper and computation times of the paper-era build | C.8 FSSI Over-Constraint Handling |
| [C.9 Earthquake Response of a Rectangular Liquid Storage Tank on Flexible Soil](C.9-FSSI-Rectangular-Tank.html) | Impulsive and convective mode frequencies and wall displacements by soil shear wave velocity in Tables 1 and 2 of the paper | C.9 FSSI Rectangular Tank |
| [C.10 Steady Unsaturated Seepage](C.10-Steady-Unsaturated-Seepage.html) | Tangent, step-control and increment-strategy comparisons from the final paper | C.10 Steady Unsaturated Seepage |
| [C.11 Walking and Jumping on a Cable-Stayed Footbridge](C.11-Cable-Stayed-Footbridge.html) | Measured first natural frequency of Super Bridge 1 and vertical response with and without tuned mass dampers | C.11 Cable-Stayed Footbridge |
| [C.12 Seismic Response of the JRC Reinforced Concrete Office Building](C.12-JRC-EC8-Building.html) | Published ETABS periods, base shear and interstorey drift | C.12 JRC EC8 Building |
