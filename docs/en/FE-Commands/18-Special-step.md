# 18. Special Step

## 18.1 *Step, Type=ModelUpdating

hfAnalyzer supports model updating using sensor-measured data to determine the material properties of the analysis model.

```
*Step, Type=ModelUpdating,Static|Modal|Bayesian, Name=name[, PREV=prevStep]
  maxIter, tol, ...
*Activate, Type=Element
 elset1, elset2, ...
*Activate, Type=Constraint
 ....
*Activate, Type=Load
 ....
*SensorPair, MeasuredData=csvFile[,Generate]
 sensor-id, sensor-fromId:toId, sensor-fromId:toId:spacing...
 ...
*DesignVariable
 {stiff|mass}, firstDesignVarElset1, firstDesignVarElset2,...
 {stiff|mass}, secondDesignVarElset1, secondDesignVarElset2, ...
 ...
```

##### Optional First data line

```
*Step, Type=ModelUpdating,Static, Name=name[, PREV=prevStep]
 maxIter, ftol, dtol, degree
 ...

*Step, Type=ModelUpdating,Modal, Name=name[, PREV=prevStep]
 maxIter, ftol, dtol, degree, modePairing, weightFactor, regularizationFactor
 ...

*Step, Type=ModelUpdating,Bayesian, Name=name[, PREV=prevStep]
 maxIter, ftol, dtol, stdeq, a, b, c
 ...
```
##### First data line
!!! note ""
    - __maxIter:__ Maximum iteration number. Default is 300. If set to zero, the default value is used.
    - __ftol:__ Convergence tolerance for residuals, default: 1E-8.
    - __dtol:__ Convergence tolerance for design variables, default: 1E-8.
    - __degree:__ Degree of the design variable during internal computation. The degree should be 1 or 2, with the default being 1.
    - __modePairing:__ Specifies the method for selecting modes to compare. Options are Frequency or Shape, with the default being Frequency.
    - __weightingFactor:__ Characteristic value used in the weighting matrix. If set to 0, the weighting matrix is not used; otherwise, it is used as a weight (default: 0).
    - __regularizationFactor:__ Regularization coefficient between 0 and 0.3. If set to 0, regularization is not used (default: 0).
    - __stdeq:__ Standard deviation for equation error. If set to zero, it is estimated using the default method.
    - __a, b:__ Parameters of covariance for design variable error. Default is zero. If set to zero, they are estimated using the default method.
    - __c:__ Parameter of the covariance for residual error. The default is 0.01. If set to zero, the default estimation method is used.

Model updating is targeted at linear systems and consists of the following two forms:

▪ Static Model Updating
   Determines the stiffness ratio that closely matches the measured data from the given analysis model using data obtained from strain gauges or displacement gauges under static load conditions.

▪ Model Updating Using Modal Identification Results
   Determines the stiffness or mass ratio of the analysis model using dynamic data obtained from strain gauges or accelerometers processed through modal identification techniques.

`*Step, Type=ModelUpdating, Static` refers to static model updating, while `*Step, Type=ModelUpdating, Modal` and `*Step, Type=ModelUpdating, Bayesian` refer to model updating using modal identification results. Since these model updates target linear systems, they are limited to elements using the Isoelasticity material model. The applicable materials and sections are as follows.

```
*Material, Type=IsoElasticity
*Section, Type=ElasticBeam
*Section, Type=Shell
*Section, Type=Solid
*Section, Type=MCK
  → Only Spring, EarthSpring, and PointMass are allowed (adjusting the coefficients of the actual MCK section while keeping the connected material unchanged).
*Section, Type=EmbeddedLine
```

The `*SensorPair` command is used to specify sensor measurement points for comparison with results from the analysis. The `MeasuredData=csvFile` specifies the CSV file containing the measured mode results in the following format. The sensors specified must be ordered correctly.

The sensor points of `*SensorPair` and the measured data file follow these rules.

- The sensor columns of the measured data file correspond one to one to the points in the order written in `*SensorPair`.
- Each point must be a point defined in the sensor and can be used only once in a Step. A point the sensor does not have (for example `sensor-1:12` for a sensor with points 1 to 9) or a point written twice stops the input with the error `Invalid sensor point <number> (missing or duplicated)`.
- A sensor used by `*SensorPair` cannot be deleted in hfStudio. A redefinition of the sensor that leaves out a point used by `*SensorPair` is not applied either, and the existing sensor stays as it was.
- When `csvFile` is a relative path, it is read from:
  - hfAnalyzer: the folder of the input file (inp or HDB). hfAnalyzer moves to that folder when it runs. A file made with `Generate` is written to the same path.
  - hfStudio: the file is not read at import. When the model is saved, it is looked for in **the folder of the HDB file being saved**, and its content goes into the HDB. The folder of the inp file is not used.
  - So to save in hfStudio into a folder other than that of the inp file, put the measured data file in the save folder as well, or write `csvFile` as an absolute path.
  - If the file is not found, the Output Window reports the full path and the Step name, and the save fails. The first save of a model that was neither opened from nor saved to an HDB leaves an existing file at the target path unchanged. For a model that was opened from or saved to an HDB there is no such guarantee, whether it is saved into the same HDB or under a new name (Save As), so check first that the measured data file is in the save folder.
  - A file in the save folder with the same name but other content is read, so take care.
  - These rules do not apply with `Generate`. The file is not read at save and its content does not go into the HDB; the measured data is made anew in the analysis.
- A saved HDB holds the content of the measured data file. Opening that HDB and saving it into another folder, or continuing the analysis from it, does not need the original file.
- However, redefining that Step or using undo/redo in hfStudio reads the measured data again, so the next save looks for the file in the HDB folder by the rules above.

▪ For Static Cases: The csvFile should be provided in the following format.


```
# *Step, Type=ModelUpdating, Static
# sensor1, sensor2, ...
  -1.8E-6, -3.26E-6, ...
```

▪ For Modal Cases: You can specify the method for selecting modes to compare by writing `Frequency` or `Shape` in the `modePairing` position of the first data line. The default is `Frequency`. The csvFile should be provided in the following format.

```
# *Step, Type=ModelUpdating,Modal
# mode_no, naturalFreq, damping, sensor1, sensor2, ...
          1,    2.08, 0.05, 0, -1.8E-6, -3.26E-6, ...
           ,    6.15, 0.05
           ,    9.01, 0.05, 3.35E-16, -1.63E-14, 1.7E-6, ...
```
The constraints are as follows:

- The natural frequencies must be provided and sorted in ascending order.
- When mode numbers are given, the modes obtained from the analysis are matched to those numbers.
- If mode numbers are not provided, mode matching is done by using the closest natural frequency when `Frequency` is given, and to achieve a MAC index close to 1 when `Shape` is given.
- When mode matching is based on `Shape`, the mode shapes must be provided.
- When performing optimization on matched modes, both the natural frequencies and shapes (when provided) are used.
- The damping ratio is ignored (reserved).

▪ For Bayesian Cases: The csvFile should be provided in the following format.

Mode numbers and damping ratios are ignored, and the natural frequencies and shapes must always be specified simultaneously.


```
# *Step, Type=ModelUpdating,Bayesian
# mode_no, naturalFreq, damping, sensor1, sensor2, ...
          1,    2.08, 0.05, 0, -1.8E-6, -3.26E-6, ...
          2,    6.15, 0.05, 0, -2.1E-6, -4.1E-6, ...
          3,    9.01, 0.05, 3.35E-16, -1.63E-14, 1.7E-6, ...
```
The constraints are as follows:

- The natural frequencies must be provided and sorted in ascending order.
- The natural modes must be provided.
- Mode numbers are ignored.
- The damping ratio is ignored (reserved).

Each line of the `*DesignVariable` data specifies the elset corresponding to the design variable. If "stiff" is specified at the beginning of each line, it sets the stiffness ratio as the design variable; if "mass" is specified, it sets the mass ratio. The degree specifies the order of the design variable during internal calculations, and can be either 1 or 2, with the default being 1. In Bayesian cases, this is ignored.

When model updating is performed, the results correspond to the SPF (Stiffness Proportional Factor) and MPF (Mass Proportional Factor) for the elsets specified in `*DesignVariable`. These field values are output to the `hdb` file corresponding to each element. Additionally, a new input value reflecting these values will be generated. For example, consider the following case where updating is performed in the model.inp file.


```
...
*Step, Type=ModelUpdating,Modal, Name=update
...
*DesignVariable
 stiff, left
 stiff, center
 mass, right
```

The results files generated will include the HDB file (`.hdb`) and a new input file(`.inp`).

▪ HDB file (`.hdb`): This file stores SPF, MPF, and other relevant data as frame fields of a result Step named update (see [19.3](19-HDB-file-structure.html#hdb-frames)).

▪ New Input File Reflecting SPF and MPF: This file will include materials, sections, and elsets adjusted according to the SPF and MPF values. The file will be named `update.inp`.


```
# ###############################################
# Generation from update step from model.inp
# Main Results
#  stiff, left, 1.23
#  stiff, center, 1.5
#  mass, right, 0.8
# ###############################################

*Material, Type=IsoElasticity, Name=conc
 2.5e+10, 0.2, 0, 2000  # E, nu, alpha, density

...
```

* __Note__

1. In `*Step, Type=ModelUpdating, Modal|Bayesian`, let ns be the number of sensor points, nd be the number of design variables, and nm be the number of data entries (number of rows in the data file). The following conditions must be satisfied:
   - If only Frequency is provided: nm >= nd
   - If both Frequency and mode shape are provided: ns * nm >= nd

2. When specifying the Generate option in `*SensorPair, MeasuredData=dataFile, Generate`, a test dataFile will be created. In the case of `*Step, Type=ModelUpdating, Static`, the current analysis results with the applied load condition will be generated as a data file (1 row). In the case of `*Step, Type=ModelUpdating, Modal|Bayesian`, a minimum number of rows satisfying the first condition will be written to the data file.



##### Example

```
*Geometry, Type=Spline, Name=spline
 0,  0,  0
 10, 0.8,0
 20, 0,  0

*Sensor, Type=Line, Name=lineSensor1
 Strain, girder, spline, 1
 0, 1, 2, 5
 8:14:3         # 8, 11, 14

# NOTE. Generate 1 .hdb file + 2 input files

*Step, Type=ModelUpdating,Static, Name=update1
*Activate, Type=Element
 ALL
*SensorPair, MeasuredData=data.txt
 lineSensor1-1, lineSensor1-2, ...
*DesignVariable
 stiff, left, center

*Step, Type=ModelUpdating,Modal, Name=update2
*Activate, Type=Element
 ALL
*SensorPair, MeasuredData=data.txt
 lineSensor1-1, lineSensor1-2, ...
*DesignVariable
 stiff, left, center
 mass, right
```


## 18.2 *Step, Type=ShapeEstimation

hfAnalyzer can estimate the deformed shape of the analysis model using data measured from sensors (Deformed Shape Estimation).


```
*Step, Type=ShapeEstimation,  Name=name[, PREV=prevStep]
 MAC, mac, nmode | modeNumber, ...
*Activate, Type=Element
 elset1, elset2, ...
*Activate, Type=Constraint
 ....
*Activate, Type=Load
 ....
*SensorPair, MeasuredData=csvFile[,Generate]
 sensor-id, sensor-fromId:toId, sensor-fromId:toId:spacing...
 ...
*Output[, Elset=elset1, elset2, ..., Constraint=constraint1, constraint2, ...]
 field|sensorName,...
 ...
*Print[, File=file]
 field@target|sensorName...
 ...

```

##### First data line
!!! note ""
    - __MAC, mac, nmode:__ Remove the close modes at the given mac value from the sensor units and use the lower-order modes specified by nmode.
    - __modeNumber, ...:__ Eigenmode numbers or mode number patterns used. The mode number pattern is in the form of `start:end:spacing`, and spacing can be omitted if it is 1. This data line is required.

Deformed shape estimation involves estimating the deformed shape from sensor data and recording the results in the HDB file (`.hdb`) as the deformed shape. It assumes a linear system and estimates the deformed shape through the superposition of sensor mode shapes calculated from eigenvalue analysis. The modes used for this estimation are selected through two methods:

(1) Excluding close sensor modes using the MAC index

This is when inputting something like MAC, 0.95, 3 in the first data line. A total of 3 sensor modes are used for deformed shape estimation. Among the calculated modes, if the MAC index between them is 0.95 or higher, they are considered the same mode at the sensor mode level, and only the lower-order modes are selected. Internally, six (twice the number of required modes) modes are calculated, and those with a MAC index of 0.95 or higher are grouped together. Within the same group, the lower-order modes are selected; for instance, if the MAC index between modes 1 and 3 is 0.95 or higher, then modes 1, 2, and 4 will be selected.

(2) Forcing the user to specify sensor modes

This is when the user specifies the sensor modes using numbers in the first data line, such as 1, 2, 3 or 1, 3, 5:7. There may be cases where the sensor modes do not possess linear independence, which can lead to the algorithm failing.

The input file follows the same format as that used in `*Step, Type=ModelUpdating, Static`. The rules for the sensor points of `*SensorPair` and for the folder of the measured data file are the same as in ModelUpdating.


```
# *Step, Type=ShapeEstimation
# sensor1, sensor2, ...
  -1.8E-6, -3.26E-6, ...
  ...
```



##### Example

```
*Geometry, Type=Spline, Name=spline
 0,  0,  0
 10, 0.8,0
 20, 0,  0

*Sensor, Type=Line, Name=lineSensor1
 Strain, girder, spline, 1
 0, 1, 2, 5
 8:14:3         # 8, 11, 14

*Step, Type=ShapeEstimation, Name=update1
  1, 3, 5:7
*Activate, Type=Element
 ALL
*SensorPair, MeasuredData=data.txt
 lineSensor1-1, lineSensor1-2, ...

*Step, Type=ShapeEstimation, Name=update2
 MAC, 0.95,10
*Activate, Type=Element
 ALL
*SensorPair, MeasuredData=data.txt
 lineSensor1-1, lineSensor1-2, ...
```


## 18.3 *Step, Type=PerformanceEvaluation

The system provides a Performance Evaluation feature.

```
*Step, Type=PerformanceEvaluation, Name=name
  USD, phi, gd, gl | ASD
*TargetElements
 elset, ...
*Capacity
 elset, negCapacity, posCapacity
 ...
*ImpactFactor
 elset, i_code, i_mea
 ...
*Demand
 elset, dd_frame, ll_min_frame, ll_max_frame, C=SSF.Mx|SSF.My|BSF.My|BSF.Mz          [for USD]
 elset, dd_frame, ll_min_frame, ll_max_frame, C=y1,z1,y2,z2,...                      [for ASD]
 ...
*Deflection
 elset, org_frame[, upd_frame]
 ...
```

##### First data line
!!! note ""
    - __USD, phi, gd, gl:__ Assign ultimate strength design, with strength reduction factor, load factor for dead load and live load.
    - __ASD:__ Assign allowable stress design

##### Datalines starting with *TargetElements
!!! note ""
    - __elset, ...:__ Target element sets for performance evaluation.

##### Datalines starting with *Capacity
!!! note ""
    - __elset, negCapacity, posCapacity:__ For USD, negative and positive flexural capacities [F*L].
    - __elset, negCapacity, posCapacity:__ For ASD, negative and positive allowable strains. Both values are dimensionless.

##### Datalines starting with *ImpactFactor
!!! note ""
    - __elset, i_code, i_mea:__ Impact factors used for performance evaluation. Both values are dimensionless.

##### Datalines starting with *Demand
!!! note ""
    - __elset, dd_frame, ll_min_frame, ll_max_frame:__ Frame references for dead-load, minimum live-load, and maximum live-load demand results.
    - __C=SSF.Mx|SSF.My|BSF.My|BSF.Mz:__ For USD, response component used for demand evaluation.
    - __C=y1,z1,y2,z2,...:__ For ASD, evaluation-point coordinates on the section [L]. Each coordinate pair (yi, zi) represents a local section coordinate.

##### Datalines starting with *Deflection
!!! note ""
    - __elset, org_frame[, upd_frame]:__ Frame references used for deflection-based evaluation. If upd_frame is omitted, only SF and RF are calculated.

The rules are as follows:

- For ASD, only beam elements can be applied (B2D2H, B2D2MH, B3D2H, B3D2MH).
- For USD, both beam and shell elements can be applied (S4F, S3F, S4, S3).
- To use ASD, the target beam elements must output BSE and do not consider the effects of temperature.
- To use USD, the target beam elements must output BSF, and shell elements must output SSF.
- The output fields are as follows:

    - PE_IMC, PE_IMM: Element-level fields given in `*ImpactFactor`.
    - PE_MNNEG, PE_MNPOS: Nominal moments provided in `*Capacity` for USD.
    - PE_EANEG, PE_EAPOS: Allowable strains provided in `*Capacity` for ASD.
    - PE_MDD, PE_MLLMIN, PE_MLLMAX: Calculated at the integration point for USD in `*Demand`, these represent the moment, scalar values.
    - PE_EDD, PE_ELLMIN, PE_ELLMAX: Calculated at the integration point for ASD in `*Demand`, defined at the given points within the integration points.

```
PE_EDD= [PE_EDD.1, PE_EDD.2, ...]
PE_ELLMIN = [PE_ELLMIN.1, PE_ELLMIN.2, ...]
PE_ELLMAX = [PE_ELLMAX.1, PE_ELLMAX.2, ...]
```

    - PE_SF: Element-level SF (average of SF calculated at the integration points).
    - PE_RF: Element-level RF (average of RF calculated at the integration points).
    - PE_SRF: Element-level SRF (average of SRF calculated at the integration points). This will not be output if `*Deflection` is given without upd.

The implemented performance evaluation is conducted by balancing internal capabilities with external requirements.

- USD: Nominal moments and design moments for beam and shell elements.
- ASD: Allowable strains and design strains for beam elements.

For the elements given in `*TargetElements`, the information provided in `*Capacity`, `*ImpactFactor`, `*Demand`, and `*Deflection` is read to calculate SF, RF, and SRF at each integration point of the target elements.

The example below performs a performance evaluation for two elsets: `elem-deck` and `elem-beam`.

```
*Step, Type=PerformanceEvaluation, Name=myEval
 USD, 0.85, 1.3, 2.15  # phi, gd, gl
*TargetElements
 elem-deck, elem-beam
*Capacity
 elem-pos, -1676.56, 1676.56   # elset, Mn_neg, Mn_pos
 elem-neg, -2647.43, 2647.43
*ImpactFactor
 elem-pos1, 0.275229358, 0.275229358   # elset, i_code, i_mea
 elem-pos2, 0.267857143, 0.267857143
 elem-neg1, 0.275229358, 0.275229358
 elem-neg2, 0.271493213, 0.271493213
*Demand
 elem-deck1, step-DD.LAST@org1.hdb, step-LL-min.LAST@org1.hdb, step-LL-max.LAST@org1.hdb, C=SSF.Mx
 elem-deck2, step-DD.LAST@org2.hdb, step-LL-min.LAST@org2.hdb, step-LL-max.LAST@org2.hdb, C=SSF.Mx
 elem-beam1, step-DD.LAST@org1.hdb, step-LL-min.LAST@org1.hdb, step-LL-max.LAST@org1.hdb, C=BSF.My
 elem-beam2, step-DD.LAST@org2.hdb, step-LL-min.LAST@org2.hdb, step-LL-max.LAST@org2.hdb, C=BSF.My
*Deflection
 elem-deck3, step-resp.LAST@org3.hdb, step-resp.LAST@upd.hdb
 elem-deck4, step-resp.LAST@org4.hdb, step-resp.LAST@upd.hdb
 elem-beam3, step-resp.LAST@org3.hdb, step-resp.LAST@upd.hdb
 elem-beam4, step-resp.LAST@org4.hdb, step-resp.LAST@upd.hdb
```
`*TargetElements` specifies the set of target elements, and `*Capacity`, `*ImpactFactor`, `*Demand` designate the nominal moment capacity, impact factor, and design moment, respectively. `*Deflection` is used to calculate the correction factor K for the SRF. When using `*Deflection`, if the upd_frame is not specified, only the SF and RF fields will be calculated.

The elsets used in `*TargetElements`, `*Capacity`, `*ImpactFactor`, `*Demand`, and `*Deflection` must be predefined in the model section of the input file where `*Step, Type=PerformanceEvaluation` is specified. These elsets have the following constraints:

- The sets specified in `*Demand` must be the same as those specified in `*TargetElements` (target elements = elements for design moment).
- When performing calculations on the `*TargetElements`, the values must be specified for `*Capacity` and `*ImpactFactor` since they are referenced against the `*TargetElements` (target elements < elements for nominal moments, impact factor).

Additionally, external HDB files(`.hdb`) can be used in `*Demand`, `*Deflection`, etc., in the format step.frame@hdbFile. The frame can be a number from 1 to the maximum frame number of that step, and 'last' can be used in place of the last frame number. If the `hdb` file exists, the same finite element model must be used. Therefore, the following should be verified:

- Construct the TargetNodes from the elements specified in `*TargetElements`.
- Check that the coordinate information of the TargetNodes and the degree of freedom information based on the element connections are the same across all used HDB files(`.hdb`).
- Ensure that the elements of `*TargetElements` are identical in terms of element number, element type, and node connectivity information across all used HDB files(`.hdb`). However, the connected section information may differ.


##### Example

```
*Step, Type=PerformanceEvaluation, Name=myEval
 USD, 0.85, 1.3, 2.15
*TargetElements
 deck
*Capacity
 deck-pos, -1676.56, 1676.56
 deck-neg, -2647.43, 2647.43
*ImpactFactor
 deck-pos1, 0.275229358, 0.275229358
 deck-pos2, 0.267857143, 0.267857143
 deck-neg1, 0.275229358, 0.275229358
 deck-neg2, 0.271493213, 0.271493213
*Demand
 deck, step-DD.LAST@org1.hdb, step-LL-min.LAST@org1.hdb, step-LL-max.LAST@org1.hdb, C=SSF.Mx
*Deflection
 deck, step-resp.LAST@org3.hdb, step-resp.LAST@upd.hdb


*Step, Type=PerformanceEvaluation, Name=step-performance
  ASD
*TargetElements
  elem-girder
*Capacity
  # elset, C_min, C_max
  elem-girder, -140e6/200e9, 140e6/200e9  # -140e6, 140e6  # for t < 40 mm, SM400
*ImpactFactor
  # elset, i_code, i_mea
  elem-girder, 0.1875, 0.1875
*Demand
  # elset, DD, LL-min, LL-max
  elem-girder, step-DD.LAST, step-LL.1, step-LL.2, C=1.5,1.65, 1.5,-0.65, -1.5,1.65, -1.5,-0.65
*Deflection
  # elset, resp_data
  elem-girder, step-resp.LAST
```
