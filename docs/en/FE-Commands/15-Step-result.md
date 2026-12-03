# 15. Step Result

Commands for managing analyzed results include `*PostStep`, `*History`, `*PostHistory`, and `*HDB`.

## 15.1 *History

Outputs history results of the target steps during the analysis.

```
*History, Name=name
 step1, step2, ...
 sensorName|scalarField[:orientation]@target|FarD.X@(x,y[,z])|ESE@elements|EKE@elements|ALLESE|ALLEKE|FSE|WB[.item]|Q@flowRateSensor|VQ@flowRateSensor, ...
 ...
```

##### Keyword line
!!! note ""
    - __Name=name:__ Name created by the `*History` and `*PostHistory` commands. Must be unique. A file named `name.csv` is generated. If `<DB>` is included in the name, it is replaced with the current DB name (name of the input file without the extension). In hfStudio analysis, `<DB>` uses the temporary input name for that run. Only outputs directly in the working folder whose names start with `<DB>` are renamed to the model name on completion. Specify `Name` directly for a fixed name in a subfolder or with text before `<DB>`.

##### First data line
!!! note ""
    - __step1, step2, ...:__ Target analysis steps

##### Second data line and subsequent data lines
!!! note ""
    - __sensorName:__ Name of the sensor to output
    - __scalarField[:orientation]@target:__ Name of the scalar field and its target. Fields with subcomponents are written as `D.X`, `FN.Y`, `SF.X`, `SE.X`, `S.11`, `E.33`, and so on; scalar fields such as `PEEQ` are written as is. The optional orientation is the name of a `*CoordinateSystem, Type=Orientation` or `GCS`. The form of `target` depends on whether the field is a node field or an element field:

        - `scalarField@nodes`: node field
        - `scalarField@elements-gpIndices`: element field defined at integration points
        - `scalarField@elements-gpIndices-cellId`: element field defined within a cell at integration points
        - `scalarField@elements-gpIndices-cellId-pointId`: element field defined at integration point–cell–point

        The parts of `target` are:

        - __nodes:__ Target nodes specified by node ID, node ID pattern (`start:end:spacing`, `start:end`), or nset
        - __elements:__ Target elements specified by element ID, element ID pattern (`start:end:spacing`, `start:end`), or elset
        - __gpIndices:__ Integration point indices, or integration point index patterns (`start:end:spacing`, `start:end`). Integration point indices are 1-based, and `last` represents the final integration point index
        - __cellId:__ Cell ID within an integration point. Represents layers defined with different materials in Beam/Interface/Spring elements. Exceptionally, Shell elements use B (bottom) and T (top) for homogeneous `Shell` sections, LayerId-B or LayerId-T for layered `Shell` sections, and LayerId for `CompositePlate` sections.
        - __pointId:__ Material point ID within a cell. Used in Beam elements with meshed cells or layered cells, representing material points inside the cell. For layered `Shell` sections, B/T refer to the bottommost/topmost thickness integration points of the specified layer.
    - __FarD.X@(x,y[,z]), FarV.X@(x,y[,z]), FarA.X@(x,y[,z]):__ Displacement, velocity, and acceleration at a `FarField` grid point, given by `(x,y)` in 2D or `(x,y,z)` in 3D. `.X` selects the X component. Use `.Y` for Y, or `.Z` for Z in 3D. Field and component names are case-sensitive. Exactly one active FarField grid point must match the coordinates within tolerance in each target step.

        An interface point records the total near-field motion. An interior point records the scattered field in Dynamic with `DRM` active on that FarField, and the normal field in Static or Dynamic without that load. A Dynamic step following Static inherits the converged static state. In Frequency, `FarD` gives the mode shape, and `FarV` and `FarA` give the components scaled using the modal angular frequency.
    - __FarD.P@(x,y[,z]), FarV.P@(x,y[,z]), FarA.P@(x,y[,z]):__ Hydrodynamic pressure and its first and second time rates at an `AcousticFarField` grid point, given by `(x,y)` in 2D or `(x,y,z)` in 3D. The coordinates must match one grid point in an active acoustic exterior in each target step. In Frequency, `FarD.P` gives the mode shape, and `FarV.P` and `FarA.P` give the components scaled using the modal angular frequency. A public inlet node also supports `D.P@nodeID`, `V.P@nodeID`, and `A.P@nodeID`.
    - __ESE@elements, EKE@elements:__ Whole-element energy for a linear element ID, pattern, or elset. `ESE` is elastic or stored energy, and `EKE` is current kinetic energy. An elset expands to one column per element; no integration-point index is used.
    - __ALLESE, ALLEKE:__ Whole-model energy sums requested without a target. `ALLESE` includes active-element `ESE` and active conservative-constraint storage; `ALLEKE` includes active-element kinetic energy. An active `AcousticFarField` contributes fluid volume and sloshing surface energy to `ALLESE`, and fluid kinetic energy to `ALLEKE` for positive-frequency modes.
    - __FSE:__ Total free-surface stored energy from active `AcousticImpedance` positive `a` terms and `AcousticFarField` sloshing faces, available in a Frequency step.
    - __WB[.item]:__ Transient seepage water-balance request. Use `WB` for all items or select one item such as `WB.QIN`.
    - __Q@flowRateSensor, VQ@flowRateSensor:__ Flow rate and cumulative flow volume measured by a `SeepageFlowRate` sensor.

The `*History` command saves individual components of node or element-level fields in a time-based history file. For sensors, the scalar value defined in the sensor is used. For `scalarField@target`, both the scalar field name and target location must be specified. `scalarField` is divided into node and element fields.

`ESE` and `EKE` are supported only for linear elements. Structural `ESE` is the stored energy of the linear stiffness, and structural `EKE` is evaluated from the current velocity and mass. Requesting energy results for a nonlinear element causes an error. See [Section 14.14](14-Step.html#1414-output), `*Output`, for the complete definition and acoustic-element restrictions.

A History whose targets are all Frequency steps uses `Mode` and `FrequencyHz` as its first two CSV columns instead of time columns. `ALLESE`, `ALLEKE`, `FSE`, and element energies are peak values for each returned mode in its current normalization. `FSE` is not stored in HDB frames and is unavailable in a general time history or `*PostHistory`. Acoustic element `EKE` is unavailable in a general time history. Requesting time-history `ALLEKE` in a step with active acoustic elements or an active `AcousticFarField` raises an error.

An orientation transforms the vector or tensor before extracting the requested component. CSV headings retain `scalarField:orientation@target`. Supported results are nodal vector/rotation components of `D`, `V`, `A`, `FN`, `FE`, `FK`, `FC`, `FM`; material tensor components `11`, `22`, `33`, `12`, `23`, `31` of `S`, `E`, `EM`, `EE`, `EP`, `ENM`, `ETH`, `SB` for continuum and shell elements (including CS6/CS8); and continuum seepage vector components of `GRADP`, `GRADH`, `FLX`. Two-dimensional continuum results and two-dimensional nodal results (`X`, `Y`, `RZ`) support only in-plane orientations; a 2D nodal `RZ` only changes sign when the orientation's z axis is $-Z$. Element-local result sets such as `BSF`, `BSE`, `BST`, `SSF`, `SSE`, `SST`, `SF`, `SE`, `DF`, `DE`, `ITR`, `IRD`, scalars, vector magnitudes and tensor principal/invariant scalars are excluded.

Shell material stresses and strains remain in the element-local axes at the output location when orientation is omitted. Explicit `GCS` transforms them into global components; an Orientation name transforms them into that coordinate system. Specify B/T for a homogeneous Shell section, LayerId-B/T for a layered Shell section, or LayerId for CompositePlate. For example, `S.11@10-2-T` is local stress, `S.11:GCS@10-2-T` is global stress, and `S.11:inc@10-2-T` is stress in the inc coordinate system at the same location. Each integration point uses its own local axes.

##### For Node Fields
!!! note ""
    1. Specified as `field.sub[:orientation]@nodes`.
    2. `nodes` specifies the target nodes using node IDs, node ID patterns (`start:end:spacing`, `start:end`), or nsets. A node ID can be given either as an integer or as an expression enclosed in parentheses.
    3. The following fields are available: `D`, `V`, `A`, `FN`, `FE`, `FK`, `FC`, `FM`.
        - `D`: Displacement, `D` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `V`: Velocity, `V` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `A`: Acceleration, `A` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `FN`: Externally applied nodal force (external force), `FN` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `FE`: Equivalent nodal force (external force), `FE` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `FK`: Restoring force (internal force), `FK` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `FC`: Damping force (internal force), `FC` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
        - `FM`: Inertia force (internal force), `FM` = [`X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG`]
    4. Subcomponents include characters such as `X`, `Y`, `Z`, `RX`, `RY`, `RZ`, `P`, `H`, `MAG` representing degrees of freedom or computed values. They are case-sensitive:
        - `X`, `Y`, `Z`: Translational degrees of freedom in X, Y, Z directions
        - `RX`, `RY`, `RZ`: Rotational degrees of freedom in RX, RY, RZ directions
        - `P`: Pressure degree of freedom (acoustic and seepage elements)
        - `H`: Total head degree of freedom (seepage elements). `D.H` is the total head and `V.H` its rate of change; other fields do not compute it and return 0.
        - `MAG`: Magnitude of `X`, `Y`, `Z` degrees of freedom (computed as the vector magnitude)
    5. Examples:
        - `D.X@1`: X displacement at node 1
        - `D.X:inc@1`: X component of the node 1 displacement transformed into the inc orientation
        - `D.X@2:8:2`: X displacement at nodes 2, 4, 6, 8
        - `D.P@2:5`: Pressure P at nodes 2, 3, 4, 5
        - `D.MAG@10`: Magnitude of X, Y, Z displacements at node 10 (computed as vector magnitude)
        - `FN.RX@slab`: RX-direction external nodal force for node set "slab"
        - `D.X@2+5`: Equivalent to `D.X@7`
        - `D.X@3*(4-1)`: Equivalent to `D.X@9`
        - `D.Z@1+2:9:3`: Equivalent to `D.Z@3:9:3`

##### For Element Fields
!!! note ""
    1. In `scalarField[:orientation]@target`, the `scalarField` is expressed as `field.sub` when subcomponents exist, or simply as `field` when no subcomponents are present.
    2. The following lists applicable field names and their subcomponents:

        - `BSF` = [Nx My Mz Vy Vz T], beam section forces
        - `BSE` = [Ex Ky Kz Gxy Gxz Hx], beam section deformation
        - `BST` = [T0 Ty Tz], beam section temperature
        - `SSF` = [Nx Ny Nxy Mx My Mxy Vx Vy], shell section forces
        - `SSE` = [Ex Ey Exy Kx Ky Kxy Gxz Gyz], shell section deformation
        - `SST` = [T0 Tz], shell section temperature
        - `SF` = [X Y Z RX RY RZ], spring forces
        - `SE` = [X Y Z RX RY RZ], spring deformation
        - `DF` = [X Y Z RX RY RZ], damping forces
        - `DE` = [X Y Z RX RY RZ], damping deformation rate
        - `S` = [11 22 33 12 23 31 P1 P2 P3 Mises], stress
        - `E` = [11 22 33 12 23 31 P1 P2 P3], total strain
        - `EM` = [11 22 33 12 23 31 P1 P2 P3], mechanical strain
        - `EE` = [11 22 33 12 23 31 P1 P2 P3], elastic strain
        - `EP` = [11 22 33 12 23 31 P1 P2 P3], plastic strain
        - `ENM` = [11 22 33 12 23 31 P1 P2 P3], non-mechanical strain
        - `ETH` = [11 22 33 12 23 31 P1 P2 P3], thermal strain
        - `SB` = [11 22 33 12 23 31 P1 P2 P3], back stress
        - `PEEQ`, Equivalent plastic strain
        - `PEEQT`, Tensile equivalent plastic strain
        - `PEEQC`, Compressive equivalent plastic strain
        - `DAMAGET`, ConcreteDamage tensile damage $d_t$
        - `DAMAGEC`, ConcreteDamage compressive damage $d_c$
        - `DAMAGE`, ConcreteDamage total damage $D$ applied to stress
        - `MTEMP`, Material temperature
        - `ECUN`, Last compressive loading strain from origin of UGeneric material
        - `ETUN`, Last tensile loading strain from origin of UGeneric material
        - `ITR` = [A B N], interfacial traction
        - `IRD` = [A B N], interfacial relative displacement
        - `ELTIME`, Element elapsed physical time after activation
        - `ECR`, Creep strain. Components 11, 22, 33, 12, 23, 31 can also be requested, as in `ECR.11`.
        - `ESH`, Shrinkage strain. Components as for `ECR`.
        - `EAG`, Aging strain. Components as for `ECR`.
        - `IRD0`, Effective relative displacement at damage onset of interface materials
        - `IRDM`, Maximum effective relative displacement after damage of interface materials
        - `IDMG`, Damage index of interface materials
        - `SPF`, Stiffness proportional factor in ModelUpdating
        - `MPF`, Mass proportional factor in ModelUpdating
        - `P`, Pore pressure at integration points of seepage elements
        - `PRATE`, Pore pressure rate at integration points of seepage elements
        - `H`, Total head at integration points of seepage elements
        - `GRADP` = [X Y Z MAG], Pore pressure gradient at integration points of seepage elements
        - `GRADH` = [X Y Z MAG], Total head gradient at integration points of seepage elements
        - `FLX` = [X Y Z MAG], Flux (Darcy velocity) at integration points of seepage elements
        - `VWC`, Volumetric water content for VGM and User seepage materials
        - `SAT`, Degree of saturation for seepage materials
        - `KR`, Relative permeability used by the seepage solver
        - `ESE`, Whole-element elastic or stored energy for a linear element; use `ESE@elements` without an integration-point index
        - `EKE`, Whole-element current kinetic energy; use `EKE@elements` without an integration-point index

        Components `12`, `23`, and `31` of strain fields `E`, `EM`, `EE`, `EP`, `ENM`, and `ETH` are engineering shear strains $\gamma_{ij}$. Principal values, principal directions, and result coordinate-system rotations use tensor shear components $\varepsilon_{ij}=\gamma_{ij}/2$; rotated shear components are also output as engineering shear strains. Stress fields `S` and `SB` do not use this halving conversion.
    3. When expanded, the target of `scalarField[:orientation]@target` can take the forms `elements-gpIndices`, `elements-gpIndices-cellId`, or `elements-gpIndices-cellId-pointId`. `ELTIME` is the element elapsed physical time after activation and is a derived element field. In `*History`, use it only with the ordinary element-field form `ELTIME@elements-gpIndices`. For example, `ELTIME@10-1`, `ELTIME@10-last`, and `ELTIME@elset1-1` are valid, but `ELTIME@10` and `ELTIME@elset1` are not.
    4. `elements` specifies the target elements using element IDs, element ID patterns (`start:end:spacing`, `start:end`), or element sets. An element ID can be given as an integer or as an expression enclosed in parentheses. `gpIndices` specify the target integration point indices, using either explicit indices or index patterns (`start:end:spacing`, `start:end`). Integration point indices are 1-based, and `last` refers to the final integration point index. `gpIndices` may also include expressions enclosed in parentheses. When using expressions in `elements` or `gpIndices`, note that the `-` operator can be confused with the hierarchy separator, so enclose such expressions in parentheses.
    5. The format and examples for continuum elements are as follows:
        - `scalarField@elements-gpIndices`
        - Examples
            - `S.12@3-1`: element 3, integration point 1, field S.12
            - `S.11:inc@3-1`: element 3, integration point 1, component 11 of the stress tensor transformed into the inc orientation
            - `S.Mises@5-1:3`: element 5, integration points 1, 2, 3, field S.Mises
            - `PEEQ@beam-1:last`: beam element set, all integration points (1:last), field PEEQ
    6. The format and examples for beam elements are as follows:
        - `scalarField@elements-gpIndices`: element field defined at integration points
        - `scalarField@elements-gpIndices-cellId-pointId`: element field defined at integration point–cell–point
        - Examples
            - `BSF.My@3-1`: element 3, integration point 1, field BSF.My
            - `BSF.My@3:5-1`: elements 3, 4 and 5, integration point 1, field BSF.My
            - `BSF.Nx@slab-1`: slab element set, integration point 1, field BSF.Nx
            - `S.11@1-1-2-10`: beam element, element 1, integration point 1, cell 2, pointId 10, field S.11
            - `EM.11@2-2-1-3`: beam element, element 2, integration point 2, cell 1, pointId 3, field EM.11
            - `BSF.Nx@10-1`: element 10, integration point 1, field BSF.Nx
            - `BSF.Nx@(2+3)-1`: element 5, integration point 1, field BSF.Nx
            - `BSF.Nx@(3*(4-1)+1)-2`: element 10, integration point 2, field BSF.Nx (parentheses required)
            - `BSF.Nx@(5-2)-1`: element 3, integration point 1, field BSF.Nx (parentheses required)
    7. The format and examples for Spring and Interface elements are as follows. For Spring elements, `gpIndex` is always 1.
        - `scalarField@elements-gpIndices`: element field defined at integration points
        - `scalarField@elements-gpIndices-cellId`: element field defined within a cell at integration points
        - Examples
            - `SF.X@3-1`: Spring element, element 3, gp=1 (always 1), field SF.X
            - `SE.X@1-1`: Spring element, element 1, gp=1 (always 1), field SE.X
            - `SF.X@1-1`: Spring element, element 1, gp=1 (always 1), field SF.X
            - `EM.11@1-1-1`: Spring element, element 1, gp=1, cell 1, field EM.11
            - `IRD.A@1-2`: Interface element, element 1, gp=2, field IRD.A
            - `S.11@1-2-2`: Interface element, element 1, gp=2, cell 2 (direction B), stress S.11
    8. The format and examples for Shell elements are as follows:
        - `scalarField@elements-gpIndices`: element field defined at integration points
        - `scalarField@elements-gpIndices-B/T`: element field at the bottom/top thickness integration point of a homogeneous `Shell` section
        - `scalarField@elements-gpIndices-LayerId-B/T`: element field at the bottommost/topmost thickness integration point of the specified layer in a layered `Shell` section
        - `scalarField@elements-gpIndices-LayerId`: element field at the ply-center laminar evaluation point of the specified layer in a `CompositePlate` section
        - `NSLayer` is a mass and gravity/self-weight-only layer, so it is not counted as a `LayerId` or material field output target.
        - Examples
            - `S.Mises@10-2-T`: Shell element, element 10, integration point 2, top surface, stress Mises (homogeneous section)
            - `EM.12@11-3-2-T`: Shell element, element 11, integration point 3, topmost thickness integration point of layer 2, mechanical strain EM.12 (layered `Shell` section)
            - `EM.12@11-3-2`: Shell element, element 11, integration point 3, ply-center laminar evaluation point of layer 2, mechanical strain EM.12 (`CompositePlate` section)
            - `PEEQ@101-4-B`: Shell element, element 101, integration point 4, bottom surface, field PEEQ

##### Seepage water-balance and surface-flow requests

The following special requests are available only in live `*History` output. They are not available in `*PostHistory`.

- `WB` is available only for a Transient seepage Step and expands, in order, to `WB.QIN`, `WB.QOUT`, `WB.QSTO`, `WB.QERR`, `WB.VSTO`, `WB.VERR`, and `WB.QDEF`.
- `WB.QIN` and `WB.QOUT` are the positive total inflow and outflow rates.
- `WB.QSTO` is the signed storage rate and `WB.QERR=WB.QIN-WB.QOUT-WB.QSTO` is the rate imbalance.
- `WB.VSTO` and `WB.VERR` are the Step-local accumulated storage volume and accumulated imbalance volume.
- `WB.QDEF` is the unapplied requested flow rate at active pressure limits of `SeepageFlux` loads.
- Rate items are blank in the initial frame; cumulative items start at zero. Only accepted increments are accumulated.
- `Q@name` reads the flow rate through a `SeepageFlowRate` sensor in a Steady or Transient seepage Step. `VQ@name` is available only in a Transient seepage Step and accumulates $Q_{n+1}\Delta t$ from accepted increments. See [Section 12.4](12-Sensor.html#1214-sensor-typeseepageflowrate) for the sensor direction and surface-integration rules.



##### Example

```
*Step, Type=Static, Name=Case1
 ...

*Step, Type=Dynamic, Name=Case2
 ...

*History, Name=out   # The generated file is created as `out.csv`.
 Case1, Case2
 D.X@10    # D.X at node 10
 FK.X@10   # FK.X at node 10
 FN.X@10   # FN.X at node 10
 A.X@center_line   # A.X at all nodes of center_line
 BSF.Nx@11-1         # BSF.Nx at 1st element point of element 11
 BSF.Mz@beamset-1    # BSF.Mz at 1st element point of all elements of beamset
 S.11@11-1-10-2      # S.11 on cell 10, cell point 2 at 1st element point of element 11

*History, Name=<DB>-D  # The generated file can be created as "`DB_name`-D.csv".
 Case1, Case2
 D.X@12    # D.X at node 12

*History, Name=ExteriorMotion
 Case2
 D.X@12, FarD.X@(-28,-16), FarV.X@(-28,-16), FarA.X@(-28,-16)

*History, Name=ModeEnergy
 FRQ
 ESE@Tank, EKE@Water, ALLESE, ALLEKE, FSE
```

## 15.2 *PostHistory

After the analysis is complete (after the `.hdb` file is generated), history results for the target step are obtained and output.

```
*PostHistory, Name=name
 step1, step2, ...
 scalarField[:orientation]@target|sensorName, ...
 ...
```

The command format is the same as `*History`, except for the command name.

`*History` obtains history data during the analysis, while `*PostHistory` retrieves history data from the data specified by `*Output` after the analysis is complete. Therefore, `*History` can obtain history data for any data existing in the analysis model, even if it is not specified in `*Output`. However, `*PostHistory` is limited to data specified by `*Output`.

`ESE@elements` and `EKE@elements` require the corresponding element field in HDB. `ALLESE` and `ALLEKE` likewise require a whole-model scalar of the same name saved by `*Output`. Frequency PostHistory CSV keeps the `Mode` and `FrequencyHz` columns. `FSE` is unavailable because it is not an HDB frame result.


For orientation-based PostHistory, the original tensor or vector must be stored by `*Output`. For example, `S.11:GCS@10-2-T` requires `S`, and `D.X:inc@10` requires `D`. A previously extracted scalar alone is insufficient for a new coordinate transformation.

## 15.3 *PostStep

Combines results from new analysis steps using the analysis results.


```
*PostStep, Name=name
 targetElset, ...
 targetField, ...
 [label =] frameExpression, C=...
 ...
```
##### Keyword line
!!! note ""
    - __Name=name:__ Name of the analysis. Its definition and results are appended to the current target HDB; no separate HDB is created.

##### First data line
!!! note ""
    - __targetElset:__ Target elset

##### Second data line
!!! note ""
    - __targetField:__ Target field or sensor, such as SF, S, or D.

##### Third data line and subsequent lines
!!! note ""
    - __frameExpression:__ Rule for generating frames, e.g., `L1.MAX`, `0.8*L1.MAX + 0.8*L2.MIN`, `DC.2`
    - __label:__ Name of the generated frame. Enclose it in `"..."` when spaces or delimiters are needed.
    - __C=...:__ Scalar component (such as `BSF.My`, `SSF.Mx`, `D.MAG`) that decides the maximum and minimum of `targetField` when `MIN` or `MAX` is used in `frameExpression`. If not specified, the maximum and minimum for each field are calculated individually.

The rule for generating frames is a linear combination in the format `factor*step.frame`. Here, `factor` is a numerical value, and `step` is the name of the ResultStep used. When `factor` is 1, it can be omitted. The `frame` can be a frame number (1-based) or keywords like `min`, `max`, or `last`, where `min` refers to the minimum value across all frames, `max` to the maximum value, and `last` to the last frame. Note that the ResultStep name is case-sensitive, while `min`, `max`, and `last` are not. Every ResultStep used in the expression must contain results for all target elements, their nodes, and sensor points, with the same number of components; otherwise, an error is reported.

Each frame rule may be named with `label = frameExpression`. The unnamed form is also allowed. HDB frame metadata is described in [19.3 Frames and fields](19-HDB-file-structure.html#hdb-frames).

```
- `1.2*DC.1 + 1.8*DL.1`: Result of adding 1.2 times the first frame of the DC step and 1.8 times the first frame of the DL step.
- `1.2*L1.max`: Result of finding the maximum value across all frames in the L1 step and multiplying it by 1.2.
- `DC.2 + EQ.max`: Sum of the second frame value in the DC step and the maximum value in the EQ step.
- `DC.last + DW.last`: Sum of the last frame values in the DC and DW steps.
```

The `*PostStep` command manipulates result values for ResultStep's created within the `.hdb` file after executing a `*Step` command. Therefore, it must be placed after the `*Step` command.


##### Example

```


# Dead load case
*Step, Type=Static, Name=DC
 ...

# Live Load : Lane 1
*Step, Type=Static, Quasi, Name=L1
 Uniform, 1, 1, TUnit=s

# Live Load : Lane 2
*Step, Type=Static, Quasi, Name=L2
 Uniform, 1, 1, TUnit=s

# Earthquake
*Step, Type=Dynamic, Name=EQ
 ...


*PostStep, Name=LL
 myslab1, myslab2          # target elements
 BSF, SSF, S, D            #  target Field
 L1.MAX                    # frame 1
 L2.max                    # frame 2
 0.8*L1.MAX + 0.8*L2.MAX   # frame 3
 Lane1Min = L1.min         # frame 4
 Lane2Min = L2.MIN         # frame 5
 "LL Envelope Min" = 0.8*L1.MIN + 0.8*L2.MIN   # frame 6


*PostStep, Name=LimitState
 myslab1, myslab2          # target elements
 BSF, SSF, S, D       # target scalar fields
 ULS_BSF = 1.2*DC.2 + 1.8*LL.max, C=BSF.My, SSF.Mx
 ULS_Disp = 1.2*DC.2 + 1.8*LL.min, C=D.MAG
 DC.2 + LL.MAX + EQ.MAX
 DC.2 + LL.MIN + EQ.MIN
```


## 15.4 *HDB
Reads data from the `.hdb' file.

```
*HDB, File=hdbfile
```

##### Keyword line
!!! note ""
    - __File=hdbfile:__ `.hdb` file name


The `*HDB` command is used to read an existing HDB file when an analysis has already been performed and the HDB results need to be updated through commands like `*PostStep`. The `*HDB` command must be the first command in the file and can be used only once. After reading the HDB, the following commands can be used to modify it:

- `*Nset`: Only available for creating a new nset
- `*Elset`: Only available for creating a new elset
- `*PostStep`
- `*PostHistory`
- `*Step, Type=PerformanceEvaluation`


##### Example

```
*HDB, File=bridge.hdb

*PostStep, Name=LL
 myslab1, myslab2          # target elements
 BSF, SSF, S, D            #  target Field
 L1.MAX                    # frame 1
 L2.max                    # frame 2
 0.8*L1.MAX + 0.8*L2.MAX   # frame 3
 Lane1Min = L1.min         # frame 4
 Lane2Min = L2.MIN         # frame 5
 "LL Envelope Min" = 0.8*L1.MIN + 0.8*L2.MIN   # frame 6


*PostStep, Name=LimitState
 myslab1, myslab2          # target elements
 BSF, SSF, S, D       # target scalar fields
 ULS_BSF = 1.2*DC.2 + 1.8*LL.max, C=BSF.My, SSF.Mx
 ULS_Disp = 1.2*DC.2 + 1.8*LL.min, C=D.MAG
 DC.2 + LL.MAX + EQ.MAX
 DC.2 + LL.MIN + EQ.MIN

*PostHistory, Name=<DB>-D  # The generated file is created as "`DB_name`-D.csv".
 Case1, Case2
 D.X@12    # D.X at node 12

```


