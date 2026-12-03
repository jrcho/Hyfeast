# V.4 Shell Element

The input files are in `Examples/V.4 Shell Element/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.4.1 Simply-supported Plate

As shown in the figure, three analyses were performed for the out-of-plane behavior of a simply supported two-way slab: natural frequency analysis, central point load application, and self-weight application.

![](../../Verification/media/V.4.1.png)
**Figure V.4.1** Analysis model

**Table V.4.1** Vertical Displacement at the Center under Center Point Load

| Mesh  | ABAQUS<br>S4R5 | ABAQUS<br>CSS8 | MIDAS    | S4F     | S3F      | S4       | S3       | CS8      | CS6      |
|:-----:|:--------------:|:--------------:|:--------:|:-------:|:--------:|:--------:|:--------:|:--------:|:--------:|
| 4×4   | 0.434897       | no data        | 0.587892 | 0.54978 | 0.547116 | 0.549775 | 0.547116 | 0.549362 | 0.549979 |
| 10×4  | 0.581961       | no data        | 0.588615 | 0.58153 | 0.580148 | 0.581535 | 0.580148 | 0.581438 | 0.581865 |
| 20×8  | 0.587233       | 0.58690        | 0.589004 | 0.58713 | 0.58667  | 0.587128 | 0.58667  | 0.587039 | 0.586964 |
| 40×14 | 0.588578       | no data        | 0.58906  | 0.58856 | 0.588417 | 0.588562 | 0.588417 | 0.588477 | 0.588412 |

**Table V.4.2** Vertical Displacement at the Center under Self-Weight

| Mesh  | ABAQUS<br>S4R5 | ABAQUS<br>CSS8 | MIDAS   | S4F     | S3F     | S4      | S3      | CS8     | CS6     |
|:-----:|:--------------:|:--------------:|:-------:|:-------:|:-------:|:-------:|:-------:|:-------:|:-------:|
| 4×4   | no data        | no data        | no data | 1.81509 | 1.80663 | 1.81509 | 1.80663 | 1.81425 | 1.81741 |
| 10×4  | no data        | no data        | no data | 1.98772 | 1.98553 | 1.98772 | 1.98553 | 1.98738 | 1.99124 |
| 20×8  | no data        | no data        | no data | 2.0138  | 2.01402 | 2.0138  | 2.01402 | 2.01349 | 2.0144  |
| 40×14 | no data        | no data        | no data | 2.02033 | 2.02048 | 2.02033 | 2.02048 | 2.02002 | 2.02029 |

**Table V.4.3** Natural Frequency Analysis Results (First Three Modes)

| Mesh  | ABAQUS<br>S4R5               | ABAQUS<br>CSS8              | MIDAS                       | S4F                            | S3F                            | S4                             | S3                             | CS8                            | CS6                            |
|:-----:|:----------------------------:|:---------------------------:|:---------------------------:|:------------------------------:|:------------------------------:|:------------------------------:|:------------------------------:|:------------------------------:|:------------------------------:|
| 4×4   | 0.55253<br>1.8496<br>8.669   | no data                     | 0.39331<br>1.5418<br>1.5673 | 0.42599<br>1.72341<br>2.2208   | 0.427736<br>2.2304<br>3.65585  | 0.42599<br>1.72341<br>2.2208   | 0.427736<br>2.2304<br>3.65585  | 0.425925<br>1.79505<br>2.21638 | 0.425821<br>1.89252<br>2.21721 |
| 10×4  | 0.39829<br>1.65191<br>1.6690 | no data                     | 0.39340<br>1.5661<br>1.5779 | 0.398336<br>1.65959<br>1.6723  | 0.398756<br>1.66219<br>1.79318 | 0.398336<br>1.65959<br>1.6723  | 0.398756<br>1.66219<br>1.79318 | 0.398275<br>1.65811<br>1.72605 | 0.397869<br>1.64806<br>1.7505  |
| 20×8  | 0.39402<br>1.5977<br>1.6622  | 0.39373<br>1.5830<br>1.6879 | 0.39343<br>1.5782<br>1.6376 | 0.394631<br>1.59778<br>1.661   | 0.394623<br>1.5974<br>1.67347  | 0.394631<br>1.59778<br>1.661   | 0.394623<br>1.5974<br>1.67347  | 0.394569<br>1.59647<br>1.713   | 0.394476<br>1.59493<br>1.71876 |
| 40×14 | 0.39371<br>1.5829<br>1.6581  | no data                     | 0.39343<br>1.5783<br>1.6376 | 0.393706<br>1.58284<br>1.65478 | 0.393693<br>1.58262<br>1.65885 | 0.393706<br>1.58284<br>1.65478 | 0.393693<br>1.58262<br>1.65885 | 0.393645<br>1.58157<br>1.7072  | 0.393618<br>1.58117<br>1.70968 |

S4R5 : Abaqus conventional shell element S4R5

CSS8 : Abaqus continuum shell element CSS8

**Table V.4.4** Comparison of Left-Side Vertical Reactions for 40×14 Mesh

| Position(Left Side) |    Node     | ABAQUS S4R5 |  MIDAS   |   S4F   |
|:-------------------:|:-----------:|:-----------:|:--------:|:-------:|
|       Corner        | Corner Node |   70976.4   | 71764.25 | 69844.7 |
|         1/7         |             |   28413.5   | 27818.94 | 29757.4 |
|         2/7         |             |   26878.4   | 26456.54 | 26683.8 |
|         3/7         |             |   26937.4   | 27166.59 | 26880.7 |
|         4/7         |             |    27597    | 27406.56 | 27560.8 |
|         5/7         |             |   27404.5   | 27659.77 | 27556.8 |
|         6/7         |             |   28004.3   | 27801.33 | 27818.1 |
|       Center        | Center Node |   27576.9   | 27852.04 | 27795.4 |

\- Compared with ABAQUS, S4F agrees well.

**NSLayer Verification**

The `*-SSPlate40x14-NSLayerVV.inp` cases are derived from the corresponding `*-SSPlate40x14-Layered.inp` models by adding one non-structural layer with thickness 0.1 and the same density as the structural material. The non-structural layer is expected to contribute to mass and gravity load only. Therefore, the center displacement under the point load must remain unchanged, the first natural frequency must decrease because of the added mass, and the self-weight response with `Scope=All` must match the sum of `Scope=Structural` and `Scope=NonStructural` within printed-result precision.

**Table V.4.4a** NSLayer Verification Results for 40x14 Layered Shell Models

| Element | CPoint center $D_Z$ | Layered $f_1$ | NSLayer $f_1$ | Ratio | SelfAll center $D_Z$ | Structural + NonStructural center $D_Z$ |
|:-------:|--------------------:|--------------:|--------------:|------:|---------------------:|----------------------------------------:|
| S3F     | -0.588417 | 0.393693 | 0.352118 | 0.894397 | -2.525600 | -2.525600 |
| S3      | -0.588417 | 0.393693 | 0.352118 | 0.894397 | -2.525600 | -2.525600 |
| S4F     | -0.588562 | 0.393706 | 0.352131 | 0.894401 | -2.525410 | -2.525412 |
| S4      | -0.588562 | 0.393706 | 0.352131 | 0.894401 | -2.525410 | -2.525412 |
| CS6     | -0.588412 | 0.393618 | 0.352056 | 0.894410 | -2.525360 | -2.525363 |
| CS8     | -0.588477 | 0.393645 | 0.352081 | 0.894412 | -2.525030 | -2.525025 |

**Input File**

The `-Layered` 40x14 variants split the same homogeneous section into two identical material layers to verify layered shell equivalence. The `-CompositePlate` variants split the same material and total thickness into ten zero-degree plies for S3F/S4F to verify CompositePlate equivalence.

- S3F-SSPlate4x4.inp : 4x4x2 elements, S3F

- S3F-SSPlate10x4.inp : 10x4x2 elements, S3F

- S3F-SSPlate20x8.inp : 20x8x2 elements, S3F

- S3F-SSPlate40x14.inp : 40x14x2 elements, S3F

- S3F-SSPlate40x14-Layered.inp : 40x14x2 elements, S3F, two-layer Shell section

- S3F-SSPlate40x14-NSLayerVV.inp : 40x14x2 elements, S3F, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

- S3F-SSPlate40x14-CompositePlate.inp : 40x14x2 elements, S3F, ten-ply CompositePlate section

- S3-SSPlate4x4.inp : 4x4x2 elements, S3

- S3-SSPlate10x4.inp : 10x4x2 elements, S3

- S3-SSPlate20x8.inp : 20x8x2 elements, S3

- S3-SSPlate40x14.inp : 40x14x2 elements, S3

- S3-SSPlate40x14-Layered.inp : 40x14x2 elements, S3, two-layer Shell section

- S3-SSPlate40x14-NSLayerVV.inp : 40x14x2 elements, S3, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

- S4F-SSPlate4x4.inp : 4x4 elements, S4F

- S4F-SSPlate10x4.inp : 10x4 elements, S4F

- S4F-SSPlate20x8.inp : 20x8 elements, S4F

- S4F-SSPlate40x14.inp : 40x14 elements, S4F

- S4F-SSPlate40x14-Layered.inp : 40x14 elements, S4F, two-layer Shell section

- S4F-SSPlate40x14-NSLayerVV.inp : 40x14 elements, S4F, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

- S4F-SSPlate40x14-CompositePlate.inp : 40x14 elements, S4F, ten-ply CompositePlate section

- S4-SSPlate4x4.inp : 4x4 elements, S4

- S4-SSPlate10x4.inp : 10x4 elements, S4

- S4-SSPlate20x8.inp : 20x8 elements, S4

- S4-SSPlate40x14.inp : 40x14 elements, S4

- S4-SSPlate40x14-Layered.inp : 40x14 elements, S4, two-layer Shell section

- S4-SSPlate40x14-NSLayerVV.inp : 40x14 elements, S4, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

- CS6-SSPlate4x4.inp : 4x4x2 elements, CS6

- CS6-SSPlate10x4.inp : 10x4x2 elements, CS6

- CS6-SSPlate20x8.inp : 20x8x2 elements, CS6

- CS6-SSPlate40x14.inp : 40x14x2 elements, CS6

- CS6-SSPlate40x14-Layered.inp : 40x14x2 elements, CS6, two-layer Shell section

- CS6-SSPlate40x14-NSLayerVV.inp : 40x14x2 elements, CS6, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

- CS8-SSPlate4x4.inp : 4x4 elements, CS8

- CS8-SSPlate10x4.inp : 10x4 elements, CS8

- CS8-SSPlate20x8.inp : 20x8 elements, CS8

- CS8-SSPlate40x14.inp : 40x14 elements, CS8

- CS8-SSPlate40x14-Layered.inp : 40x14 elements, CS8, two-layer Shell section

- CS8-SSPlate40x14-NSLayerVV.inp : 40x14 elements, CS8, Shell section with NSLayer; verifies unchanged point-load stiffness, reduced frequency, and gravity Scope superposition

## V.4.2 Effect of 5-Dof Shell

As shown in the figure, static and natural frequency analyses were performed for a hollow square tube, and the results were compared.

![](../../Verification/media/V.4.2.png)
**Figure V.4.2** Simply Supported Beam with Hollow Box Section

**Table V.4.5** Vertical Displacements at Loading Points

| Node | Abaqus S4   | Abaqus S4R  | Abaqus S4R5 | Hyfeast S4F |
|------|-------------|-------------|-------------|-------------|
| 3207 | -3.4185E-05 | -3.5181E-05 | -3.52E-05   | -3.3793E-05 |
| 3208 | -3.5276E-05 | -3.6310E-05 | -3.63E-05   | -3.4880E-05 |
| 3209 | -3.5276E-05 | -3.6310E-05 | -3.63E-05   | -3.4880E-05 |
| 3210 | -3.4185E-05 | -3.5181E-05 | -3.52E-05   | -3.3793E-05 |

**Table V.4.6** Vertical Support Reactions

| Node | Abaqus S4 | Abaqus S4R | Abaqus S4R5 | Hyfeast S4F |
|------|-----------|------------|-------------|-------------|
| 207  | 9.854     | 9.853      | 9.538       | 9.74323     |
| 202  | 0.1465    | 0.1473     | 0.4618      | 0.256772    |
| 203  | 0.1465    | 0.1473     | 0.4618      | 0.256772    |
| 204  | 9.854     | 9.853      | 9.538       | 9.74323     |
| 6201 | 9.853     | 9.854      | 9.539       | 9.74296     |
| 6202 | 0.1469    | 0.1473     | 0.461       | 0.257036    |
| 6203 | 0.1469    | 0.1473     | 0.461       | 0.257036    |
| 6204 | 9.853     | 9.854      | 9.539       | 9.74296     |

**Table V.4.7** Natural Frequencies (Hz)

| Mode | Abaqus S4 | Abaqus S4R | Abaqus S4R5 | Hyfeast S4F |
|------|-----------|------------|-------------|-------------|
| 1    | 40.615    | 40.04      | 40.024      | 40.8517     |
| 2    | 54.389    | 52.73      | 51.594      | 54.0611     |
| 3    | 152.67    | 149.38     | 149.08      | 153.508     |
| 4    | 155.49    | 150.54     | 150.42      | 156.798     |

**□ Remark**

ABAQUS S4R5 : Reduced integration, small deformation, 5 DOFs

ABAQUS S4R : Reduced integration, finite deformation, 6 DOFs

ABAQUS S4 : Full integration, finite deformation, 6 DOFs

Hyfeast S4F : Full integration, resultant-based, small deformation, 5 DOFs

**Input File**

- HollowBox.inp

## V.4.3 Scordelis-Lo Roof and Pinched Cylinder

Analyses were performed for two structures commonly used for the verification of shell elements.
![](../../Verification/media/V.4.3.png)
**Figure V.4.3** Analysis Models

**Table V.4.8** Effect of Bending Angle and Mesh on Pinched Cylinder with Diaphragm

| Mesh      | Fold angle<br>(degree) | S4F<br>displ. | S4F<br>normalized | S4F<br>RCN | Belytschko & Leviathan (1994)<br>4-Node SRI | Belytschko & Leviathan (1994)<br>YASE | Belytschko & Leviathan (1994)<br>MITC4 | Belytschko & Leviathan (1994)<br>QPH |
|:---------:|:----------------------:|:-------------:|:-----------------:|:----------:|:-------------------------------------------:|:-------------------------------------:|:--------------------------------------:|:------------------------------------:|
| 4x4       | 22.5                   | 6.77393E-06   | 0.37              | 3.05E-05   | 0.37                                        | 0.39                                  | 0.37                                   | 0.37                                 |
| 8x8       | 11.3                   | 1.35662E-05   | 0.74              | 5.01E-05   | 0.75                                        | 0.76                                  | 0.74                                   | 0.74                                 |
| 16x16     | 5.6                    | 1.69565E-05   | 0.93              | 8.47E-05   | 0.94                                        | 0.94                                  | 0.93                                   | 0.93                                 |
| 32x32     | 2.8                    | 1.80480E-05   | 0.99              | 2.17E-04   |                                             |                                       |                                        |                                      |
| 64x64     | 1.4                    | 1.83797E-05   | 1.01              | 6.12E-05   |                                             |                                       |                                        |                                      |
| 90x90     | 1                      | 1.84449E-05   | 1.01              | 3.14E-05   |                                             |                                       |                                        |                                      |
| Reference |                        | 1.82480E-05   |                   |            |                                             |                                       |                                        |                                      |

RCN : estimated reciprocal condition number

**Table V.4.9** Displacements of Static Analysis by Integration Scheme (Pinched Cylinder with Diaphragm)

| Mesh      | S4F         | CS8-Lobatto3<br>CS8-NewtonCotes3 | CS8-Legendre2 |
|:---------:|:-----------:|:--------------------------------:|:-------------:|
| 4x4       | 6.77393E-06 | 6.90679e-06                      | 6.90682e-06   |
| 8x8       | 1.35662E-05 | 1.36212e-05                      | 1.36213e-05   |
| 16x16     | 1.69565E-05 | 1.69384e-05                      | 1.69386e-05   |
| 32x32     | 1.80480E-05 | 1.80113e-05                      | 1.80114e-05   |
| 64x64     | 1.83797E-05 | 1.83425e-05                      | 1.83427e-05   |
| 90x90     | 1.84449E-05 | 1.84221e-05                      | 1.84222e-05   |
| Reference | 1.82480E-05 |                                  |               |

**Table V.4.10** Natural Frequencies by Integration Scheme (Pinched Cylinder with Diaphragm)

| Mesh  | S4F                                    | CS8-Lobatto3<br>CS8-NewtonCotes3       | CS8-Legendre2                          |
|:-----:|:--------------------------------------:|:--------------------------------------:|:--------------------------------------:|
| 4x4   | 0.00323292<br>0.00513145<br>0.00665306 | 0.00323614<br>0.00508457<br>0.00668221 | 0.00323614<br>0.00508454<br>0.00668221 |
| 8x8   | 0.0027018<br>0.00275987<br>0.00505412  | 0.002703<br>0.00275504<br>0.00504239   | 0.002703<br>0.00275502<br>0.00504235   |
| 16x16 | 0.0024456<br>0.00258707<br>0.00394978  | 0.00244563<br>0.00258785<br>0.00394899 | 0.00244562<br>0.00258785<br>0.00394896 |
| 32x32 | 0.00237723<br>0.00256078<br>0.00373466 | 0.00237718<br>0.00256006<br>0.00373552 | 0.00237716<br>0.00256006<br>0.00373549 |
| 64x64 | 0.00236056<br>0.00255408<br>0.00368379 | 0.00236056<br>0.00255317<br>0.00368511 | 0.00236054<br>0.00255317<br>0.00368508 |
| 90x90 | 0.00235812<br>0.00255309<br>0.00367584 | 0.00235784<br>0.00255204<br>0.00367691 | 0.00235782<br>0.00255204<br>0.00367688 |

**Table V.4.11** Effect of Bending Angle and Mesh on Scordelis-Lo Roof

| Mesh      | Fold angle<br>(degree) | S4F<br>displ. | S4F<br>normalized | S4F<br>RCN | Belytschko & Leviathan (1994)<br>4-Node SRI | Belytschko & Leviathan (1994)<br>YASE | Belytschko & Leviathan (1994)<br>MITC4 | Belytschko & Leviathan (1994)<br>QPH |
|:---------:|:----------------------:|:--------------------:|:------------------------:|:-----------------:|:-----------------:|:-----------:|:------------:|:----------:|
| 4x4       | 10.0                   | 0.284853             | 0.94                     | 1.18E-03          | 0.96              | 1.05        | 0.94         | 0.94       |
| 8x8       | 5.0                    | 0.295151             | 0.98                     | 7.63E-05          | 0.98              | 1.01        | 0.97         | 0.97       |
| 16x16     | 2.5                    | 0.302026             | 1.00                     | 1.78E-05          | 1                 | 1.02        | 1            | 1.01       |
| 32x32     | 1.3                    | 0.305253             | 1.01                     | 1.41E-06          |                   |             |              |            |
| 64x64     | 0.6                    | 0.305846             | 1.01                     | 1.41E-07          |                   |             |              |            |
| 90x90     | 0.4                    | 0.305507             | 1.01                     | 5.07E-08          |                   |             |              |            |
| Reference |                        | 0.3024               |                          |                   |                   |             |              |            |

**Table V.4.12** Displacements of Static Analysis by Integration Scheme (Scordelis-Lo Roof)

| Mesh      | S4F      | CS8-Lobatto3<br>CS8-NewtonCotes3 | CS8-Legendre2 |
|:---------:|:--------:|:--------------------------------:|:-------------:|
| 4x4       | 0.284853 | 0.282778                         | 0.28278       |
| 8x8       | 0.295151 | 0.291716                         | 0.291718      |
| 16x16     | 0.302026 | 0.296533                         | 0.296535      |
| 32x32     | 0.305253 | 0.29805                          | 0.298052      |
| 64x64     | 0.305846 | 0.298599                         | 0.298601      |
| 90x90     | 0.305507 | 0.298744                         | 0.298746      |
| Reference | 0.3024   |                                  |               |

**Table V.4.13** Natural Frequencies by Integration Scheme (Scordelis-Lo Roof) (Hz)

| Mesh  | S4F                           | CS8-Lobatto3<br>CS8-NewtonCotes3 | CS8-Legendre2                 |
|-------|-------------------------------|----------------------------------|-------------------------------|
| 4x4   | 3.13863<br>12.2226<br>13.3496 | 3.13666<br>12.2269<br>13.3393    | 3.13665<br>12.2269<br>13.3393 |
| 8x8   | 3.02455<br>11.6312<br>12.3592 | 3.03<br>11.6308<br>12.3838       | 3.02999<br>11.6308<br>12.3838 |
| 16x16 | 2.97706<br>11.4768<br>11.8256 | 2.99123<br>11.4728<br>11.8838    | 2.99122<br>11.4728<br>11.8838 |
| 32x32 | 2.95841<br>11.435<br>11.6513 | 2.98017<br>11.4316<br>11.7371    | 2.98016<br>11.4316<br>11.7371 |
| 64x64 | 2.95508<br>11.425<br>11.612 | 2.97663<br>11.4208<br>11.6949    | 2.97662<br>11.4208<br>11.6948 |
| 90x90 | 2.95684<br>11.4242<br>11.6151 | 2.97579<br>11.4188<br>11.6864    | 2.97578<br>11.4188<br>11.6863 |

**Input File**

- S4F-Pinched4.inp : Pinched Cylinder with Diaphragm with 4x4 element, S4F

- S4F-Pinched8.inp : Pinched Cylinder with Diaphragm with 8x8 element, S4F

- S4F-Pinched16.inp : Pinched Cylinder with Diaphragm with 16x16 element, S4F

- S4F-Pinched32.inp : Pinched Cylinder with Diaphragm with 32x32 element, S4F

- S4F-Pinched64.inp : Pinched Cylinder with Diaphragm with 64x64 element, S4F

- S4F-Pinched90.inp : Pinched Cylinder with Diaphragm with 90x90 element, S4F

- CS8-Pinched4.inp : Pinched Cylinder with Diaphragm with 4x4 element, CS8

- CS8-Pinched8.inp : Pinched Cylinder with Diaphragm with 8x8 element, CS8

- CS8-Pinched16.inp : Pinched Cylinder with Diaphragm with 16x16 element, CS8

- CS8-Pinched32.inp : Pinched Cylinder with Diaphragm with 32x32 element, CS8

- CS8-Pinched64.inp : Pinched Cylinder with Diaphragm with 64x64 element, CS8

- CS8-Pinched90.inp : Pinched Cylinder with Diaphragm with 90x90 element, CS8


- S4F-Scordelis4.inp : Scordelis-Lo Roof with Diaphragm with 4x4 element, S4F

- S4F-Scordelis8.inp : Scordelis-Lo Roof with Diaphragm with 8x8 element, S4F

- S4F-Scordelis16.inp : Scordelis-Lo Roof with Diaphragm with 16x16 element, S4F

- S4F-Scordelis32.inp : Scordelis-Lo Roof with Diaphragm with 32x32 element, S4F

- S4F-Scordelis64.inp : Scordelis-Lo Roof with Diaphragm with 64x64 element, S4F

- S4F-Scordelis90.inp : Scordelis-Lo Roof with Diaphragm with 90x90 element, S4F

- CS8-Scordelis4.inp : Scordelis-Lo Roof with Diaphragm with 4x4 element, CS8

- CS8-Scordelis8.inp : Scordelis-Lo Roof with Diaphragm with 8x8 element, CS8

- CS8-Scordelis16.inp : Scordelis-Lo Roof with Diaphragm with 16x16 element, CS8

- CS8-Scordelis32.inp : Scordelis-Lo Roof with Diaphragm with 32x32 element, CS8

- CS8-Scordelis64.inp : Scordelis-Lo Roof with Diaphragm with 64x64 element, CS8

- CS8-Scordelis90.inp : Scordelis-Lo Roof with Diaphragm with 90x90 element, CS8

## V.4.4 Temperature Gradient through the Thickness

A simply supported strip under a temperature gradient through the thickness verifies the temperature-gradient load of the shell elements. The strip has length $L=10$, width 1 and thickness $h=0.4$, and is divided into 10 parts along its length. The material has $E=3\times10^{10}$, $\nu=0$ and $\alpha=10^{-5}$. The left end is restrained in X and Z and the right end in Z, and one node of the left end is also restrained in Y. `*Load, Type=Temperature` applies the gradient $T_z=100$ through the thickness. The continuum shell elements (CS8, CS6) are supported at their bottom nodes. The `-CompositePlate` variants use, for S4F and S3F, a CompositePlate section that divides the same material and total thickness into ten 0-degree plies.

The gradient produces a constant curvature $\alpha T_z$ in the strip. These supports do not restrain the thermal strain, so the strip bends without stress, and the vertical displacement at mid-length of a longitudinal edge (node 51) is as follows.

$$
D_Z=\frac{\alpha T_z L^2}{8}=0.0125
$$

**Table V.4.14** Vertical Displacement at the Center under Temperature Gradient

| Element | $D_Z$    | Ratio to Exact |
|:-------:|:--------:|:--------------:|
| S4F     | 0.0125   | 1.000          |
| S3F     | 0.0125   | 1.000          |
| S4F (CompositePlate) | 0.0125 | 1.000 |
| S3F (CompositePlate) | 0.0125 | 1.000 |
| S4      | 0.0125   | 1.000          |
| S3      | 0.0125   | 1.000          |
| CS8     | 0.0125   | 1.000          |
| CS6     | 0.0125   | 1.000          |

**Input File**

- S4F-TempGradient.inp : 10 elements, S4F

- S3F-TempGradient.inp : 10x2 elements, S3F

- S4F-TempGradient-CompositePlate.inp : 10 elements, S4F, ten-ply CompositePlate section

- S3F-TempGradient-CompositePlate.inp : 10x2 elements, S3F, ten-ply CompositePlate section

- S4-TempGradient.inp : 10 elements, S4

- S3-TempGradient.inp : 10x2 elements, S3

- CS8-TempGradient.inp : 10 elements, CS8

- CS6-TempGradient.inp : 10x2 elements, CS6

## V.4.5 Section Offset

This example verifies the section offset. The strip of [V.4.4](#v44-temperature-gradient-through-the-thickness) ($L=10$, width 1, $h=0.4$, $E=3\times10^{10}$, $\nu=0$, $\alpha=10^{-5}$) is given `Offset=0.5`, which places the reference surface on the top face. Each input has three steps.

- `Axial`: the left end is fixed and an axial force $P=10^6$ acts on the reference surface at the right end. The force acts at a distance $e=h/2$ from the mid-surface, so it also bends the strip.
- `Gradient`: with the supports of [V.4.4](#v44-temperature-gradient-through-the-thickness), a temperature gradient $T_z=100$ through the thickness is applied. The temperature change `T` is that of the mid-surface, so the temperature change of the reference surface is $T_zh/2$.
- `Gravity`: the left end is fixed and an acceleration $g_x=10$ along the length is applied as a gravity load ($\rho=2500$). The resultant of the self-weight acts on the mid-surface and the fixed end restrains the whole section, so the strip only stretches and does not bend.

The displacements of the reference surface at the right end are as follows. The vertical displacement at mid-length under the gradient is 0.0125 as in [V.4.4](#v44-temperature-gradient-through-the-thickness). The strain is constant within a 3-node element, so $D_X$ of `Gravity` at tip node 102, which the table lists, is 2.24% below the exact value.

$$
\text{Axial:}\quad D_X=\frac{PL}{EA}+\frac{Pe^2L}{EI}=0.0033333,\qquad D_Z=-\frac{PeL^2}{2EI}=-0.0625
$$

$$
\text{Gradient:}\quad D_X=\alpha\frac{h}{2}T_zL=0.002
$$

$$
\text{Gravity:}\quad D_X=\frac{\rho g_xL^2}{2E}=4.16667\times10^{-5},\qquad D_Z=0
$$

**Table V.4.15** Displacements of the Strip with Section Offset

| Element              | Axial $D_X$ | Axial $D_Z$ | Gradient $D_X$ | Gradient $D_Z$ (center) | Gravity $D_X$ | Gravity $D_Z$ |
|:--------------------:|:-----------:|:-----------:|:--------------:|:-----------------------:|:-------------:|:-------------:|
| Exact                | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.16667e-05   | 0             |
| S4F                  | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.16667e-05   | 0             |
| S3F                  | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.07341e-05   | 0             |
| S4F (CompositePlate) | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.16667e-05   | 0             |
| S3F (CompositePlate) | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.07341e-05   | 0             |
| S4                   | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.16667e-05   | 0             |
| S3                   | 0.00333333  | -0.0625     | 0.002          | 0.0125                  | 4.07341e-05   | 0             |

`*-Offset-SixDof.inp` places the same strip in the X–Z plane and restrains `RY` at every node. `RY` is the drilling rotation of this plate, so the restraint does not change the solution, and because it refers to a global rotation every node gets six degrees of freedom. The inputs have the `Gravity` step only; the exact solution is the one above and the out-of-plane displacement is $D_Y=0$.

**Table V.4.15a** Gravity Displacements of the Strip with Six-DOF Nodes

| Element | $D_X$       | $D_Y$ |
|:-------:|:-----------:|:-----:|
| Exact   | 4.16667e-05 | 0     |
| S4F     | 4.16667e-05 | 0     |
| S3F     | 4.07341e-05 | 0     |
| S4      | 4.16667e-05 | 0     |
| S3      | 4.07341e-05 | 0     |

**Input File**

- S4F-Offset.inp, S3F-Offset.inp, S4-Offset.inp, S3-Offset.inp : Shell section, `Offset=0.5`

- S4F-Offset-CompositePlate.inp, S3F-Offset-CompositePlate.inp : ten-ply CompositePlate section, `Offset=0.5`

- S4F-Offset-SixDof.inp, S3F-Offset-SixDof.inp, S4-Offset-SixDof.inp, S3-Offset-SixDof.inp : strip in the X-Z plane, six-DOF nodes, gravity

## V.4.6 CompositePlate Laminates

Unsymmetric laminates verify the CompositePlate section. The geometry is the strip of [V.4.4](#v44-temperature-gradient-through-the-thickness) and the material is orthotropic ($E_1=3\times10^{10}$, $E_2=10^{10}$, $G_{12}=5\times10^9$, $\nu_{12}=0.25$, $\alpha_1=10^{-5}$, $\alpha_2=3\times10^{-5}$).

**Temperature Load**

A uniform temperature change $T=100$ is applied to the laminates [0/90] (0.2 each) and [30/-60] (0.1, 0.3). The supports do not restrain the thermal deformation; the [30/-60] laminate twists, so Z is restrained at three points only. The reference values follow from the strains and curvatures of classical lamination theory with zero section forces.

**Table V.4.16** Free Thermal Deformation of Unsymmetric Laminates

| Laminate | Result | $D_X$ (end) | $D_Y$ (end) | $D_Z$ (end) | $D_Z$ (center) |
|:--------:|:------:|:-----------:|:-----------:|:-----------:|:--------------:|
| [0/90]   | Theory | 0.0186275   | 0.00186275  | 0           | 0.0863972      |
| [0/90]   | S4F    | 0.0186275   | 0.00186275  | 0           | 0.0863971      |
| [0/90]   | S3F    | 0.0186275   | 0.00186275  | 0           | 0.0863971      |
| [30/-60] | Theory | 0.0210974   | 0.0106796   | -0.0454528  | 0.0528567      |
| [30/-60] | S4F    | 0.0210974   | 0.0106796   | -0.0454527  | 0.0528567      |
| [30/-60] | S3F    | 0.0210974   | 0.0106796   | -0.0454527  | 0.0528567      |

\- The end values are the displacements of node 102 ($x=10$, $y=1$) and the center value is that of node 51 ($x=5$, $y=0$).

**Transverse Shear Correction**

A cantilever of the [30/-60] laminate ($G_{23}=3\times10^9$, $G_{31}=5\times10^9$) is loaded at its end, and the printed section shear force $\mathbf V$ and shear strain $\boldsymbol\gamma$ are checked against $\mathbf V=\bar{\mathbf H}\boldsymbol\gamma$. $\bar{\mathbf H}$ is obtained separately by integrating the automatic shear-correction formula numerically through the thickness: $\bar H_{11}=1.19812\times10^9$, $\bar H_{12}=-0.215948\times10^9$, $\bar H_{22}=1.42392\times10^9$.

**Table V.4.17** Section Shear Force of the [30/-60] Laminate (Element 41, Integration Point 1)

| Component | $\gamma$    | $V$ (S4F)   | $\bar H\gamma$ |
|:---------:|:-----------:|:-----------:|:--------------:|
| xz        | 0.000861957 | 1.00453e+06 | 1.00453e+06    |
| yz        | 0.000130561 | -229.452    | -229.471       |

\- At every integration point the two values differ by at most $7.7\times10^{-6}$ of the largest shear force.

**Input File**

- S4F-Laminate-Cross.inp, S3F-Laminate-Cross.inp : [0/90] laminate, uniform temperature

- S4F-Laminate-Angle.inp, S3F-Laminate-Angle.inp : [30/-60] laminate, uniform temperature

- S4F-Laminate-Shear.inp : [30/-60] laminate, transverse shear

## V.4.7 Strain Sensor in an Inclined Direction

This example verifies strain sensors whose direction has an out-of-plane component. The geometry is the strip of [V.4.4](#v44-temperature-gradient-through-the-thickness) and the sensors lie on the mid-surface.

- `SensorShear`: the left end is fixed and a vertical force $P=10^6$ acts at the end ($\nu=0$). The transverse shear strain is $\gamma_{xz}=P/(\tfrac56Gbh)=2\times10^{-4}$, so the sensor in direction $(1,0,1)$ reads $\gamma_{xz}/2$ and the sensor in direction $(0,1,1)$ reads 0.
- `SensorThickness`: uniaxial tension $\varepsilon_x=P/(Ebh)=10^{-4}$ is applied ($\nu=0.3$). The sensor through the thickness, direction $(0,0,1)$, reads $-\nu\varepsilon_x$.

**Table V.4.18** Strain Sensor Values

| Input           | Direction | Exact   | S4F     | S3F         | S4      | S3          |
|:---------------:|:---------:|:-------:|:-------:|:-----------:|:-------:|:-----------:|
| SensorShear     | (1,0,1)   | 0.0001  | 0.0001  | 9.9981e-05  | 0.0001  | 9.9981e-05  |
| SensorShear     | (0,1,1)   | 0       | 0       | 1.0141e-08  | 0       | 1.0141e-08  |
| SensorThickness | (1,0,0)   | 0.0001  | 0.0001  | 0.0001      | 0.0001  | 0.0001      |
| SensorThickness | (0,0,1)   | -3e-05  | -3e-05  | -3e-05      | -3e-05  | -3e-05      |

**Input File**

- S4F-SensorShear.inp, S3F-SensorShear.inp, S4-SensorShear.inp, S3-SensorShear.inp : inclined sensors under transverse shear

- S4F-SensorThickness.inp, S3F-SensorThickness.inp, S4-SensorThickness.inp, S3-SensorThickness.inp : through-thickness sensor under uniaxial tension

## V.4.8 Restart with Drilling Penalty

A node where shells meet at an angle between 0.1° and 5° uses six degrees of freedom with a drilling penalty stiffness. This example verifies that the state of such a node is kept across a restart. The strip of [V.4.4](#v44-temperature-gradient-through-the-thickness) is folded by 3.4° at mid-length, and an in-plane moment $M_Z=10^3$ acts on node 51 on the fold line. Step `A` of the first input saves its final state, and the second input computes step `C` from that state without changing the load. The result after the restart must equal the end of `A`.

**Table V.4.19** Rotation $R_Z$ of Node 51 before and after Restart

| Element | End of Step A | After Restart (Step C) |
|:-------:|:-------------:|:----------------------:|
| S4F     | 0.00170349    | 0.00170349             |
| S3F     | 0.00130323    | 0.00130323             |
| S4      | 0.00170349    | 0.00170349             |
| S3      | 0.00130323    | 0.00130323             |

**Input File**

- S4F-DrillRestart.inp, S3F-DrillRestart.inp, S4-DrillRestart.inp, S3-DrillRestart.inp : step `A` with `*RestartPoint`

- S4F-DrillRestart-C.inp, S3F-DrillRestart-C.inp, S4-DrillRestart-C.inp, S3-DrillRestart-C.inp : `*Restart` from the HDB of the first input. Run the first input before this one.

**References**

1.  Belytschko, T., & Leviathan, I. (1994). Physical stabilization of the 4-node shell element with one point quadrature. Computer Methods in Applied Mechanics and Engineering, 113(3-4), 321-350.
