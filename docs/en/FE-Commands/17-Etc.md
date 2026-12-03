# 17. Etc.

## 17.1 *Environment

Defines the environment settings that control the entire input file.

```
*Environment, Type=type
  ...
```

##### Keyword line
!!! note ""
	- __Type=type:__ Type of environment

		* __UnitSystem:__ Set unit system
		* __Info:__ Input string information
		* __Control:__ Set internal control variable settings

### 17.1.1 *Environment, Type=UnitSystem

Set unit system

```
*Environment, Type=UnitSystem
 force-length-time-temperature
```

##### First data line and subsequent data lines
!!! note ""
	- __force:__ force unit (required). One of N, kN, kgf, tonf, lbf, kip
	- __length:__ length unit (required). One of m, cm, mm, km, in, ft, yd, mi
	- __time:__ time unit (required). One of s, min, hr, day
	- __temperature:__ temperature unit(required), K, C, F


The global unit system can be defined at most once within a DB. If it is not specified, the DB has no unit system. A local unit system is an object-specific unit system used to interpret that object. It is used when materials or sections are imported from an external database, or when uniaxial material models are referenced, such as in `*ShearTorsionMaterial`,  `*Section, Type=MCK`, `*Section, Type=MovingSpring` and `*Section, Type=Interface`. If a local unit system exists, the global unit system must also be defined.



##### Example

```
*Environment, Type=UnitSystem
 kN-mm-s-K

*Material, Type=IsoElasticity, Name=steelA
 KDS-2026-SS275-t16

*Material, Type=IsoElasticity, Name=steelB
 200, 0.2

*Section, Type=MCK, Name=Sp1
 Spring, X, steelA
 Spring, Y, steelB
 UnitSystem, kN-mm-s

*Section, Type=MCK, Name=Sp2
 Damper, X, steelA
 UnitSystem, kN-mm-s

*Section, Type=MCK, Name=Sp3
 Mass, 100.

*Section, Type=MovingSpring, Name=Sp
 rail
 UnitSystem, kN-mm-s
 Spring, Y, 1595E3
 Damper, Y, 1000E3

*Section, Type=Interface, Name=name
 steelA, steelB, steelA, 0.1, kN-mm
```

### 17.1.2 *Environment, Type=Info

Input string information

```
*Environment, Type=Info
 information ...
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- __information:__ multilines are allowed

The content provided in an Info block is not used in the analysis; it is intended solely for conveying information to the user.

##### Example

```
*Environment, Type=Info
 The year of completion is 2000, and it received a Grade B condition rating during the 2005 inspection.
 The rating remained the same in 2009.
```



### 17.1.3 *Environment, Type=Control

Set internal control variable settings

```
*Environment, Type=Control
 Compact=On|Off
 EquationPrint=On|Off
 Shell5DOF=coincidentDirector, penaltyDrilling
 OutputPrecision=single|double
 ConstraintHandler=Gauss|QR
 NonsmoothIntegrationLevel=level
 BoundaryTolerance=btol
```

##### First data line and subsequent data lines
!!! note ""
    - __Compact=On|Off:__ Specifies whether to output nsets, elsets, and surfaces in compact form (default On).
    - __EquationPrint=On|Off:__ Specifies whether to output equation numbers and constraints to a file (default Off). The output file name format is input-step.eqn and is generated for each step.
    - __Shell5DOF=coincidentDirector, penaltyDrilling:__ Defines characteristic values at the nodes where 5-DOF shells meet.

        * __coincidentDirector:__ The minimum angle to distinguish between the 5-DOF and 6-DOF at the node where the 5-DOF shells meet. The unit is degrees and must be a value between 0 and 90, and less than penaltyDrilling (default 0.1).
        * __penaltyDrilling:__ The angle of the bending difference of shells at the node where the 5-DOF shells meet, for which the penalty drilling rotational stiffness is applied when assembled in 6-DOF. The unit is degrees and must be a value between 0 and 90 (default 5).

    - __OutputPrecision=single|double:__ The precision of real numbers used for result-frame field values in the `.hdb` file (default=single).
    - __ConstraintHandler=Gauss|QR:__ The algorithm used for processing constraint equations. QR is faster, while Gauss is slower but more robust (default=QR).
    - __NonsmoothIntegrationLevel=level:__ The level of numerical integration order applied when integrating nonsmooth or discontinuous functions. Values can be 0, 1, 2, or 3, with the default being 3. A value of 0 applies low-order integration corresponding to the shape function, 1 applies precision 5, 2 applies precision 7, and 3 applies precision 9.
    - __BoundaryTolerance=btol:__ The allowable boundary tolerance when finding the position of sensors or connection points at the boundaries of continuum or shell elements in commands like `*Sensor` and `*Constraint, Type=Embedded`. If within this tolerance, it is assumed to be at the boundary. The default: 1E-4.

##### Example

```
*Environment, Type=Control
 Compact=Off

*Environment, Type=Control
 OutputPrecision=double
```



## 17.2 *Stop
Stop Input File Parsing

```
*Stop
```

## 17.3 *TestMaterial
Test material model for given strain history

```
*TestMaterial, Mat=mat, FILE=file
 Type=cond, FIELD=field1, field2, ...
 e1,e2,...,N=n
 ...
```

##### Keyword line
!!! note ""
    - __Mat=mat:__ material
    - __FILE=file:__ output file name

##### First data line
!!! note ""
    - __TYPE=cond:__ Stress state. Options include U (1-axis stress), PS (plane stress), PE (plane strain), AX (axisymmetric), S (shell condition), G (3D).
    - __FIELD=field1, field2, ...:__ Results to be outputted. S indicates stress, E indicates strain, DSDE indicates Jacobian (for results other than DSDE, refer to `*Output`).

##### Second data line
!!! note ""
    - __e1,e2,...:__ Strain. The number is determined according to the stress state.
    - __N=n:__ Subpoint (Default 1).

`*TestMaterial` tests the material model using the given strain history and outputs the results to the file specified by `FILE`. This command is executed immediately, and the results are not stored in the database.

##### Example

```
*MATERIAL, Type=vonMises, Name=mat
 2000000.        # E, nu, alpha, density
 3000., 300.,    # yield, H, theta, Kinf, K0, delta

# U strain history = 0.004, 0.005, 0.006, 0.0048, ..., -0.006
*TestMaterial, Mat=mat, FILE=J2-U.csv
  Type=U, Field=DSDE,E,S,EP,PEEQ
  0.004,
  0.006, N=2
 -0.006, N=10

*TestMaterial, Mat=mat, FILE=J2-3D.csv
  Type=G, Field=DSDE,E,S,EP,PEEQ
  0.004,0.,0.,0.,0.,0.
  0.006,0.,0.,0.,0.,0., N=3
 -0.006,0.,0.,0.,0.,0., N=10
```
