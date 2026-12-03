# C.4 Static Flexure Test of the Yu Group 1 RC Beam

**Experimental comparison.** The four-point bending test of the intact beam E30-C40-H6-M0 of Yu et al. (2023) is compared with a beam model and a CDP solid model. Material parameters come from the cylinder and coupon tests of the paper and from assumptions for the values the paper does not give; they were not adjusted to the load–deflection curve of the beam test. Impact-damaged beams are outside this case.

## Specimen and models

The beam is 4,000 mm long, spans 3,300 mm, and is 400 mm wide and 600 mm deep. The loading points are 300 mm apart and 1,500 mm from the supports. Three D32 bars at the bottom and two D32 bars at the top are placed 70 mm from the concrete faces, with closed D10 stirrups at 100 mm. Load is the total load, the sum of the two loading-point loads; deflection is the midspan value.

**Table C.4.5** Finite element representations of the Yu beam specimen

| Model | Representation |
|---|---|
| Beam | Full span between the supports, 36 B2D2H elements, 24-layer section with reinforcement Point cells, `UGeneric` concrete |
| Solid | Quarter model using length and width symmetry, C3D8 40×12×4 (50 mm), `ConcreteDamage`, perfectly bonded embedded bars and stirrups |

B2D2H is a Bernoulli beam without shear deformation. In the solid model, the surface nodes of the support and loading plates, assumed 100 mm wide, are connected by `BeamLink` to reference nodes with free rotation, and a vertical displacement of 16 mm is applied to the loading reference node. The middle bottom bar on the width symmetry plane and the midspan stirrup use half their areas. Self weight is not included.

![](../../Case-Studies/media/C.4.1.png)
**Figure C.4.1** Specimen, Section, Solid Quarter Model and Beam Model

## Materials

Concrete uses $f'_c=41.7$ MPa and $E_c=18{,}934$ MPa from Table 1, with an assumed Poisson's ratio of 0.2. Compression follows the Thorenfeldt curve, as in the section analysis of the paper.

$$
\sigma_c=f'_c\,\frac{n\,(\varepsilon/\varepsilon_0)}{n-1+(\varepsilon/\varepsilon_0)^{nk}},\qquad
n=0.8+\frac{f'_c}{17},\qquad
\varepsilon_0=\frac{f'_c}{E_c}\frac{n}{n-1}
$$

$k$ is 1 for $\varepsilon\le\varepsilon_0$ and $0.67+f'_c/62$ beyond. Here $n=3.253$ and $\varepsilon_0=0.00318$; the strength is held constant beyond a strain of 0.01. The beam model takes the envelope on the total strain axis and the solid model takes a table on the plastic strain axis $\kappa_c=\varepsilon-\sigma_c/E_c$. No compression damage is specified.

The paper does not report the tensile strength. Both models assume $f_t=0.33\sqrt{f'_c}=2.131$ MPa and differ in the law after cracking.

**Table C.4.6** Post-cracking concrete tension laws by beam model

| Model | Tension law after cracking |
|---|---|
| Beam | Straight line to zero at 6 times the cracking strain $\varepsilon_{cr}=f_t/E_c$, as in the section analysis of the paper |
| Solid | Tension-stiffening curve $\sigma_t=f_t(\varepsilon_{cr}/\varepsilon)^{0.4}$, held constant beyond a strain of 0.11 |

The tension input of the solid model is `Strain`, with abscissa $\kappa_t=\varepsilon-\sigma_t/E_c$. No tension damage is specified. The CDP shape parameters are $a=0.12$, $K_c=2/3$, $a_p=0.2$ and eccentricity 0.1; the viscosity is $10^{-5}$ for a step time of 1.

Reinforcement is assumed bilinear through the yield and fracture points of Table 2: (0.00217, 430 MPa) and (0.188, 603 MPa) for D32, and (0.00255, 460 MPa) and (0.137, 570 MPa) for D10.

![](../../Case-Studies/media/C.4.2.png)
**Figure C.4.2** Uniaxial Laws of the Beam and Solid Models

## Load–deflection comparison

Peak errors use the 735 kN of Table 3 of the paper; curve errors use the experimental curve extracted from Fig. 5. Secant stiffness is the total load of 500 kN divided by the midspan deflection at which it is first reached. NRMSE is the RMSE over midspan deflections of 0.25–14.55 mm divided by 735 kN.

**Table C.4.1** Peak Load, Secant Stiffness and Curve Error

| Case | Peak total load | Peak error | Secant stiffness at 500 kN | Curve NRMSE |
|---|---:|---:|---:|---:|
| Experiment | 735 kN | – | 109.3 kN/mm | – |
| Section analysis of the paper | 692.2 kN | −5.82% | 115.0 kN/mm | 3.60% |
| beam | 696.0 kN | −5.30% | 108.4 kN/mm | 4.45% |
| solid3d-50 | 726.4 kN | −1.18% | 84.4 kN/mm | 9.19% |

The beam model is close to the experiment in post-cracking stiffness and yield point, and gives lower loads after yielding. The solid model is close to the experiment up to about 300 kN and has the closest peak load, but its stiffness in between is lower: at 500 kN its deflection is 5.92 mm against 4.57 mm in the experiment. The curve bends, as the bottom bars yield, at a deflection of about 6.2 mm in the beam model and about 10.4 mm in the solid model.

![](../../Case-Studies/media/C.4.3.png)
**Figure C.4.3** Experiment, Published Analysis, Beam and Solid Results

**Table C.4.2** Total Load at Selected Midspan Deflections (kN)

| Midspan deflection (mm) | Experiment | Section analysis of the paper | beam | solid3d-50 | solid3d-50-linear |
|---|---:|---:|---:|---:|---:|
| 1 | 139.1 | 161.9 | 185.9 | 175.3 | 157.7 |
| 2 | 242.6 | 251.8 | 266.3 | 258.1 | 200.6 |
| 3 | 344.1 | 353.2 | 350.6 | 326.0 | 255.4 |
| 4 | 444.3 | 461.0 | 441.8 | 388.7 | 318.9 |
| 5 | 543.1 | 572.6 | 537.2 | 448.2 | 361.4 |
| 6 | 633.0 | 665.2 | 635.1 | 504.1 | 403.9 |
| 7 | 698.7 | 677.4 | 655.6 | 555.7 | 448.7 |
| 8 | 698.7 | 682.6 | 663.8 | 605.3 | 493.2 |
| 10 | 714.8 | 689.6 | 674.9 | 700.7 | 574.6 |
| 12 | 721.8 | 692.2 | 683.4 | 721.5 | 652.0 |
| 14 | 730.8 | 689.6 | 689.7 | 725.5 | 689.3 |

The experimental curve could not be extracted between deflections of 2.08 and 3.01 mm, where other curves hide it, so the experimental values at 2 mm and 3 mm are on the straight line between the points on either side. Within the first 1 mm all three analyses give higher loads than the experiment.

## Post-cracking stiffness of the solid model

The stiffness loss of the solid model occurs in the shear span. Flexural cracks continue in the diagonal-tension direction, and a horizontal band of compressive plastic strain appears in the element layer just above the bottom bars. Cracked elements deform plastically while they transfer shear between the bars and the web; the isotropic CDP has no separate parameter that retains shear transfer across cracks. At the largest load the stirrup stress is at most 368 MPa, below yield, and the bottom bars have yielded at 444 MPa.

![](../../Case-Studies/media/C.4.4.png)
**Figure C.4.4** Solid Model: Plastic Strains at the Largest Load

This behavior is sensitive to the tension law after cracking. `solid3d-50-linear` applies the straight-line law of the beam model to the solid model. The tensile strength drops to 1% at a strain of 0.00068, the strain in the horizontal band becomes about four times larger, the stirrups yield, and the secant stiffness at 500 kN falls to 61.3 kN/mm.

**Table C.4.3** Sensitivity of the Solid Model to the Tension Law

| Input | Peak total load | Peak error | Secant stiffness at 500 kN | Curve NRMSE | Largest stirrup stress |
|---|---:|---:|---:|---:|---:|
| solid3d-50 | 726.4 kN | −1.18% | 84.4 kN/mm | 9.19% | 368 MPa |
| solid3d-50-linear | 692.6 kN | −5.77% | 61.3 kN/mm | 19.50% | 471 MPa |

A tension law that suits a section analysis overestimates the shear-span deformation when it is carried over to the solid model unchanged. The `Strain` input of the solid model does not account for element size, so these results are for the 50 mm mesh.

![](../../Case-Studies/media/C.4.5.png)
**Figure C.4.5** Solid Model with the Linear Tension Law: Plastic Strains at the Largest Load

## Elastic check and run records

The first-increment stiffness of the beam model is 240.24 kN/mm, equal to the Bernoulli beam value of 240.25 kN/mm for the uncracked section with transformed reinforcement. The first-increment stiffness of the solid model is 223.1 kN/mm, between that value and the beam-theory value of 215.6 kN/mm with shear deformation added for the same section.

**Table C.4.4** Completion Records

| Input | Final midspan deflection (mm) | Increments / cutbacks | Largest reaction imbalance | Analysis time |
|---|---:|---:|---:|---:|
| beam | 16.46 | 207 / 0 | 0.112% | under 1 s |
| solid3d-50 | 16.58 | 239 / 5 | 0.000% | about 2 min 30 s |
| solid3d-50-linear | 16.77 | 471 / 13 | 0.000% | about 6 min |

All three inputs complete the prescribed loading displacement. The experiment ends at a deflection of 14.68 mm, so analysis results beyond it are not compared. The beam model uses a force tolerance of $10^{-6}$ and Newton iteration without line search. Analysis times are records of the executable and computing environment at the time.

## Extraction of the experimental curve

Fig. 5 of the paper is a raster image. In the Group 1 panel the blue solid line (E30-C40-H6-M0) and the thick black line (section analysis of the paper) were separated by color, and the center of each line was read in every pixel column. From the axis ticks, one pixel is 0.021 mm and 1.29 kN. The extracted experimental curve peaks at 734.7 kN, matching the 735 kN of Table 3.

The flexural stiffness of 147 kN/mm in Table 5 and the displacement ductility of 2.93 in Table 6 of the paper are not compared, because the yield point used to obtain them is not given.

![](../../Case-Studies/media/C.4.6.png)
**Figure C.4.6** Digitized Curves over the Group 1 Panel of Fig. 5

## Full numerical data

- [Analysis summary](media/C.4-validation-summary.csv), [loads at selected deflections](media/C.4-validation-points.csv)

Full histories of time, midspan deflection, total load and support reaction are in `beam-curve.csv`, `solid3d-50-curve.csv` and `solid3d-50-linear-curve.csv` in `Result/` of the case folder. HDB files and logs are not stored; these CSVs were computed with the executable of SHA-256 `a0285d3906cd3086a0bcf072bbb1f769437ea2808e5a4d4c5686388b836d93f9`.

## Input files and running

Inputs are in `Examples/C.4 Yu Group 1 RC Beam/`.

1. Copy this folder to a working folder.
2. Run an input in a window set up with `HyfeastCmd.bat`. `run-all.bat` runs the 3 inputs in turn, each in a folder named after the input.

    ```bat
    hfAnalyzer beam.inp -n 4
    ```

3. Compare the generated CSV with the file of the same name in `Result/`. With the same executable the two files are equal. With a different executable the number of increments can differ and rows no longer line up, so compare the peak total load with the tables above.

    ```bat
    fc.exe Result\beam.csv beam.csv
    ```

The total load of the beam model is the sum of `FN.Y@16` and `FN.Y@22`; the total load of the quarter solid model is four times `FN.Y@300002`. `Result/` holds the analyzer output and the curve and summary CSVs.

## Reference

Yu, Y., Lee, S., Ahn, H., and Cho, J.-Y. (2023). "Residual Performance of Reinforced Concrete Beams Damaged by Low-Velocity Impact Loading." *Journal of Structural Engineering*, 149(3), 04022267. https://doi.org/10.1061/JSENDH.STENG-11697
