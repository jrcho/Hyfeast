# C.12 Seismic Response of the JRC Reinforced Concrete Office Building

**Application.** This example reconstructs the six-storey office building with two basements from the European Commission Joint Research Centre (JRC) Eurocode 8 worked example. The first six HYFEAST periods agree with the published ETABS values to the reported precision of 0.01 s. The base shear differs by less than 0.34% in both directions. At the mass centre, X drifts are 3.4–4.8% lower than the tabulated values at all six storeys, with a maximum absolute difference of 1.05 mm. Y drifts agree within 0.47 mm at all storeys.

## Geometry and structural model

The source plans show the different floor footprints, the orientation of the U-shaped core and the locations of the shear walls. These can be matched to the equivalent member axes in the reconstructed floor plan below.

![](../../Case-Studies/media/C.12.1a.png)
**Figure C.12.1(a)** Basement (left) and above-ground (right) design plans. P. Fajfar and M. Kreslin, JRC 68411, Figure 2.1.1, © European Union, 2012.

The upper floors measure 30 m by 14 m. The basements extend another 7 m on one side. The foundation is 6 m below grade and the roof is 19 m above grade. The first elevated floor is 4 m above grade and the five storeys above it are each 3 m high. The foundation is fixed. Each rigid floor diaphragm relates two horizontal translations and rotation about the vertical axis. Orange lines in Figure C.12.1(b) mark the axes of equivalent wall members. The star marks the mass centre used to evaluate above-ground response.

![](../../Case-Studies/media/C.12.1.png)
**Figure C.12.1(b)** Spatial frame and first elevated floor drawn from the input file. Equivalent line members represent the basement walls, shear walls and core.

Three-dimensional Timoshenko beam elements represent the beams, columns and walls. The concrete elastic modulus is 31 GPa and Poisson's ratio is zero. Effective flexural and shear stiffnesses are 50% of their uncracked values. Torsional stiffness is 10%. Beam flange widths follow JRC Figure 2.2.2. The U-shaped core uses the centroidal section properties of three rectangles. Translational masses and rotary inertias are lumped at the elevated floor mass centres. The model uses the individual masses from JRC Table 2.1.1, which sum to 2,364 t. The report prints a total of 2,362 t.

## Natural periods and mode shapes

Modes 1 and 2 are dominated by translation in X and Y respectively. In mode 3 the floors rotate about the vertical axis. Figure C.12.2 overlays each deformed mode shape on the undeformed frame in hfStudio. Colour indicates the relative magnitude of nodal displacement within each mode.

![](../../Case-Studies/media/C.12.2.png)
**Figure C.12.2** The first three mode shapes in hfStudio show X translation, Y translation and torsion, from left to right.

**Table C.12.1** Comparison of the first six natural periods

| Period (s) | Mode 1 | Mode 2 | Mode 3 | Mode 4 | Mode 5 | Mode 6 |
|---|---:|---:|---:|---:|---:|---:|
| HYFEAST | 0.9178 | 0.6790 | 0.5078 | 0.2223 | 0.1522 | 0.1204 |
| JRC Table 2.5.1 | 0.92 | 0.68 | 0.51 | 0.22 | 0.15 | 0.12 |

## Design spectrum and base shear

Both horizontal directions use the Eurocode 8 Type 1 design spectrum for ground type B, 5% damping, design ground acceleration $a_g=0.25g$, soil factor $S=1.2$ and behaviour factor $q=3$. The corner periods are 0.15, 0.50 and 2.00 s. The dominant X mode has a longer period and a lower spectral acceleration than the dominant Y mode.

![](../../Case-Studies/media/C.12.3.png)
**Figure C.12.3** Horizontal design spectrum from the input file with the first three modal periods.

For each of the 18 modes, signed horizontal foundation reactions are summed before complete quadratic combination (CQC) for each excitation direction. HYFEAST gives 2,688.14 kN in X and 3,440.48 kN in Y. Against 2,693 kN and 3,452 kN from JRC, the differences are −0.18% and −0.33%.

![](../../Case-Studies/media/C.12.4.png)
**Figure C.12.4** Base shear by direction. The grey spans connect the lower and upper estimates from the dominant effective modal mass and total mass in JRC Table 2.5.3.

## Interstorey drift and accidental torsion

Accidental eccentricity is the assumed offset accounting for uncertainty in the location of the floor mass centre. A horizontal seismic force acting at this offset produces a moment about the vertical axis, giving rise to accidental torsion. The offset for X seismic forces is 5% of the transverse 14 m dimension, or 0.70 m. For Y forces it is 5% of 30 m, or 1.50 m.

For each mode, subtract the displacements of adjacent floors at the same plan coordinates. Apply CQC to the differences for each excitation and combine the two excitations by the square root of the sum of squares (SRSS). Following option 1 in JRC §2.5.3, add the maximum absolute drift from the static accidental torsion cases, then multiply by $q=3$. For this building, the governing moments about the vertical axis come from the Y forces acting at a 1.50 m eccentricity (JRC Table 2.5.2). From storey 1 to the roof, the applied moments are 329, 559, 799, 1,039, 1,278 and 1,426 kN·m, acting simultaneously. In linear statics the absolute response gives the envelope for both signs. All HYFEAST drift columns below include $q$. JRC Table 2.5.5 reports only the values including accidental torsion.

![](../../Case-Studies/media/C.12.5.png)
**Figure C.12.5** Mass-centre interstorey drifts including accidental torsion, from the first elevated floor to the roof.

**Table C.12.2** Comparison of X and Y interstorey drifts at the mass centre

| Storey | X before (mm) | X after (mm) | JRC X (mm) | Y before and after (mm) | JRC Y (mm) |
|---|---:|---:|---:|---:|---:|
| 1 | 19.05 | 19.15 | 20 | 10.03 | 10 |
| 2 | 19.16 | 19.33 | 20 | 12.94 | 13 |
| 3 | 20.76 | 20.95 | 22 | 15.53 | 16 |
| 4 | 20.88 | 21.05 | 22 | 16.67 | 17 |
| 5 | 20.00 | 20.14 | 21 | 16.78 | 17 |
| 6 (roof) | 18.26 | 18.35 | 19 | 16.25 | 16 |

The X drift is smaller than the published value at every storey. The largest difference is 1.05 mm at storey 3. Accidental torsion adds 0.10–0.19 mm per storey in X. Its contribution at the mass centre in Y is zero to the precision shown. The building is symmetric about the Y axis. The centres of rigidity and mass lie on the same line parallel to Y, so the static torsion produces mass-centre translation along X. The total X design displacement at the roof mass centre is 118.82 mm, 0.7% above the 118 mm in JRC Table 2.5.4. Roof displacement and peak drifts are combined separately over modes, so summing the drifts does not give the roof displacement.

## Reproduction files

In a HYFEAST environment, run `hfAnalyzer jrc.inp` from `Examples/C.12 JRC EC8 Building`. Run `python compare.py jrc.hdb` for the periods, base shears and drifts, or `python compare.py jrc.hdb --torsion` for the drift breakdown. The postprocessor requires NumPy and h5py.

## References

- Fajfar, P. & Kreslin, M. (2012). [*Eurocode 8: Seismic Design of Buildings – Worked Examples*](https://doi.org/10.2788/91658), Ch. 2. JRC 68411.
- Fajfar, P. & Kreslin, M. (2011). [*Modelling and Analysis (Chapter 4 of EC8-1)*](https://eurocodes.jrc.ec.europa.eu/sites/default/files/2022-06/S3_EC8-Lisbon_P%20FAJFAR.pdf). Eurocode 8 Workshop, Lisbon.
