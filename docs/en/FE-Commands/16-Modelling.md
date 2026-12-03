# 16. Modelling


## 16.1 *Include

The `*INCLUDE` command inserts an external text file. It is used to manage complexity in input files.

```
*Include, File=file, [P=parameters]
```

##### Keyword line
!!! note ""
	- __File=file:__ file name
	- __parameters:__ parameter expression. Must be enclosed in double quotes (`"`). Optional.



##### Example

```
*INCLUDE, File=concrete.inp

*INCLUDE, File=model.inp, P="<S>=100., <T>=15.3, <Solver>={A,10}"
```

##### UnitSystem notes

- `*Include` inserts the included text into the current input stream.
- hfAnalyzer and hfStudio use the same UnitSystem interpretation rule for `*Include`.
- If the current input or host DB already has a global `*Environment, Type=UnitSystem`, the global UnitSystem inside the included file is treated as the source unit, and the imported values are converted to the current global UnitSystem.
- If the current input or host DB does not have a global UnitSystem, the global UnitSystem inside the included file is not adopted automatically, and the values are read as raw numbers without conversion.
- If sections, functions, or special definitions need to carry their own units, use each command's local `UnitSystem` or the equivalent local-unit field.
- hfStudio `File > Import File`, `File > From Clipboard`, and `Inp Text > Apply` follow the same rule. See [GUI Guide - File](../hfStudio/2.2-File.html) for the details.


## 16.2 *Parameter

Defines a parameter expression.

```
*Parameter, Name=name, "key=val, ..." [,Default]
```

##### Keyword line
!!! note ""
	- __Name=name:__ Name of the parameter expression
	- __"key=value, ...":__ Parameter expression, enclosed in double quotation marks (" ").
	- __Default:__ If specified, designates this parameter expression as the default (optional).


The name of a `*Parameter` expression must be unique and cannot be duplicated.
When multiple `*Parameter` statements are present, `Default` can be used only once.
Additionally, the `*Parameter` statement can only appear in the top-level input file
—it is not allowed within included files (e.g., those added via `*Include`).

The parameter expression must be enclosed in double quotation marks ("") and written in the form `key=value, ....`. When applied, each key is replaced with the corresponding value.

To avoid accidental replacement of unintended substrings, it is recommended to enclose the parameter key using characters that are not commonly used in normal text—such as `<A>` or `$A$`. For example, in `"<E>=20E9, <B>=7.3"`, `<E>` is replaced with `20E9`, and `<B>` with `7.3`. Also, tokens inside a parameter expression may be grouped using braces `{}`. For example, in `"<K>={R,12.3}, <B>=7.3"`, `<K>` is replaced with `R,12.3`.

For more details on the use of parameter expressions, refer to the [overview](1-Introduction.html#parameter-input) section.

##### Example

```
*Parameter, Name=VM, "<E>=2E9, <nu>=0.18", Default
*Parameter, Name=CM, "<E>=2E9, <nu>=0.18"

*Material, Type=IsoElasticity, Name=myMat
 <E>, <nu>
```

## 16.3 *Distribution

Assigns, clears, or resets element properties.

```
*Distribution, Type=type[, Remove]
  target, ...
  ...
```

##### Keyword line
!!! note ""
    - __TYPE=type:__ Distribution type (required)

        * __Section:__ Assign or clear element sections
        * __BeamCS:__ Assign or clear beam element coordinate systems
        * __BeamEndRelease:__ Assign or clear beam end-release codes
        * __EmbeddedLineSpline:__ Assign or clear EmbeddedLine spline references
        * __EmbeddedLineHostElset:__ Assign or clear EmbeddedLine host elsets
        * __MCKElementScaleFactor:__ Assign or reset the scale factor for Spring, EarthSpring, and PointMass elements
        * __MCKElementCS:__ Assign or clear the element coordinate system for Spring, EarthSpring, and PointMass elements
        * __MovingSpringInitialPosition:__ Assign or reset the initial position of MovingSpring elements
        * __ShellThickness:__ Derive and assign shell nodal thicknesses from a projection plane
    - __Remove:__ Optional. When present, each data line contains only targets and the selected property is cleared or reset to its default value.

General rules:

- Target tokens can be element numbers, elsets, or element number patterns such as `start:end[:spacing]`. Exception: `Type=ShellThickness` targets nodes and follows different target rules (see [16.3.9](#1639-distribution-typeshellthickness)).
- Duplicate target tokens in one data line are not allowed.
- When a target id pattern references missing elements, those elements are ignored without error.
- Clear and reset flows must use `Remove` on the keyword line. Omitting the last token on a normal data line is no longer a clear syntax.

### 16.3.1 *Distribution, Type=Section

Assigns or clears the section of target elements.

```
*Distribution, Type=Section
  target1,target2,..., section
  ...

*Distribution, Type=Section, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns (required)
    - __section:__ Section name (required unless `Remove` is used)

Sections may be assigned in `*Element`, but they can also be assigned or cleared later with `*Distribution, Type=Section`.

##### Example

```
*Distribution, Type=Section
 left, section1
 right, middle, section2
 1,2,3,4, section3

*Distribution, Type=Section, Remove
 2:10
```

### 16.3.2 *Distribution, Type=BeamCS

Assigns or clears the ECS (Element Coordinate System) for three-dimensional beam elements.

```
*Distribution, Type=BeamCS
  target1,target2,..., beamcs
  ...

*Distribution, Type=BeamCS, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for three-dimensional beam elements (required)
    - __beamcs:__ BeamCS name (required unless `Remove` is used)

##### Example

```
*CoordinateSystem, Type=Beam, Name=beamcs
 90

*Distribution, Type=BeamCS
 1, 2, 3, beamcs
 beamSet, beamcs

*Distribution, Type=BeamCS, Remove
 beamSet2, beamSet3
```

### 16.3.3 *Distribution, Type=BeamEndRelease

Assigns or clears end-release conditions for beam elements.

```
*Distribution, Type=BeamEndRelease
  target1,target2,..., releaseCode
  ...

*Distribution, Type=BeamEndRelease, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for beam elements (required)
    - __releaseCode:__ Combination of `Rx1`, `Ry1`, `Rz1`, `Rx2`, `Ry2`, `Rz2` (required unless `Remove` is used). For two-dimensional beam elements, only `Rz1` and `Rz2` are valid.



##### Example

```
*Distribution, Type=BeamEndRelease
 1, 2, 3, Rz1|Rz2
 beamSet, Rx1|Ry1|Rz1

*Distribution, Type=BeamEndRelease, Remove
 1:10
```

### 16.3.4 *Distribution, Type=EmbeddedLineSpline

Assigns or clears the spline for EmbeddedLine elements.

```
*Distribution, Type=EmbeddedLineSpline
  target1,target2,..., spline
  ...

*Distribution, Type=EmbeddedLineSpline, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for EmbeddedLine elements (required)
    - __spline:__ Spline name (required unless `Remove` is used)

##### Example

```
*Distribution, Type=EmbeddedLineSpline
 1,2,3, curve1
 tendonSet, curve2

*Distribution, Type=EmbeddedLineSpline, Remove
 tendonSet1,tendonSet2
```

### 16.3.5 *Distribution, Type=EmbeddedLineHostElset

Assigns or clears the host elset for EmbeddedLine elements.

```
*Distribution, Type=EmbeddedLineHostElset
  target1,target2,..., hostElset
  ...

*Distribution, Type=EmbeddedLineHostElset, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for EmbeddedLine elements (required)
    - __hostElset:__ Host elset name (required unless `Remove` is used)

##### Example

```
*Distribution, Type=EmbeddedLineHostElset
 1,2,3, girder
 tendonSet, crossbeam

*Distribution, Type=EmbeddedLineHostElset, Remove
 tendonSet1,tendonSet2
```

### 16.3.6 *Distribution, Type=MCKElementScaleFactor

Assigns or resets the scale factor for Spring, EarthSpring, and PointMass elements.

```
*Distribution, Type=MCKElementScaleFactor
  target1,target2,..., sf
  ...

*Distribution, Type=MCKElementScaleFactor, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for Spring, EarthSpring, and PointMass elements (required)
    - __sf:__ Scale factor (required unless `Remove` is used)

`Remove` resets the scale factor to the default value `1.0`.

##### Example

```
*Distribution, Type=MCKElementScaleFactor
 1, 2, 3, 2.5
 wall, 2.5

*Distribution, Type=MCKElementScaleFactor, Remove
 wall
```

### 16.3.7 *Distribution, Type=MCKElementCS

Assigns or clears the ECS (Element Coordinate System) for Spring, EarthSpring, and PointMass elements.

```
*Distribution, Type=MCKElementCS
  target1,target2,..., orientation
  ...

*Distribution, Type=MCKElementCS, Remove
  target1,target2,...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for Spring, EarthSpring, and PointMass elements (required)
    - __orientation:__ Name of a coordinate system defined with `*CoordinateSystem, Type=Orientation` (required unless `Remove` is used)

##### Example

```
*CoordinateSystem, Type=Orientation, Name=springCS
 1, 1, 0
 0, 1, 0

*Distribution, Type=MCKElementCS
 1, 2, 3, springCS
 springSet, springCS

*Distribution, Type=MCKElementCS, Remove
 springSet2, springSet3
```

### 16.3.8 *Distribution, Type=MovingSpringInitialPosition

Assigns or resets the initial position of MovingSpring elements.

```
*Distribution, Type=MovingSpringInitialPosition
  target1,target2, ..., x, y
  ...

*Distribution, Type=MovingSpringInitialPosition, Remove
  target1,target2, ...
  ...
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ Element numbers, elsets, or element number patterns for MovingSpring elements (required)
    - __x, y:__ Initial position values (required unless `Remove` is used)

`Remove` resets the initial position to `0,0`. For moving springs targeting beam elements, only the `x` value is referenced.

##### Example

```
*Distribution, Type=MovingSpringInitialPosition
 100, -5, 0.

*Distribution, Type=MovingSpringInitialPosition, Remove
 101:110
```

### 16.3.9 *Distribution, Type=ShellThickness

Derives and assigns nodal thicknesses of shell elements (S3, S3F, S4, S4F) from a projection plane.

```
*Distribution, Type=ShellThickness
  target1,target2,...
  n1, h1
  n2, h2
  n3, h3
 [n4, h4]

*Distribution, Type=ShellThickness
  target1,target2,...
  x1, y1, z1, h1
  x2, y2, z2, h2
  x3, y3, z3, h3
 [x4, y4, z4, h4]
```

##### Data lines
!!! note ""
    - __target1,target2,...:__ First data line. Node numbers, node number patterns, node sets, or surfaces to which the thickness is applied (required). A node number pattern is in the form of `start:end:spacing`, where spacing can be omitted if it is 1. If a surface is specified, the nodes within the surface are the targets.
    - __n, h:__ Anchor node number and the thickness at that location (required) [L]
    - __x, y, z, h:__ Anchor position coordinates [L] and the thickness at that location (required) [L]

This type is block structured. For other `*Distribution` types each data line is an independent assignment, but here one block is one projection. The first data line lists the projection targets, and the following 3 to 4 anchor lines define the projection plane and its thickness distribution. The plane is evaluated at each target node and the interpolated thickness is stored per node; export writes only the resolved `*Nprop, Type=ShellThickness` form.

- All anchors in one block must use the same form, either node form (`n, h`) or coordinate form (`x, y, z, h`); mixing is not allowed.
- Each anchor thickness must be zero or greater, and a negative interpolated nodal thickness is an error.
- Collinear anchors are an error.
- The foot of the perpendicular from each target node must lie within the face region defined by the anchors; otherwise it is an error. Extrapolation is not supported. A foot that lies outside the region by no more than `BoundaryTolerance` in natural coordinates (see [17.1.3](17-Etc.html#1713-environment-typecontrol)) is moved onto the boundary.
- If any target node of a block fails, no nodal thickness of that block is changed.
- If the four anchors do not lie on the same plane (warped), the projection uses the bilinear surface interpolated from the four anchors by shape functions.
- Use multiple blocks when multiple planes are needed.
- `Remove` is not supported for this type. Use `*Nprop, Type=ShellThickness, Remove` to remove nodal thicknesses (see [2.6.1](2-Node.html#261-nprop-typeshellthickness)).

##### Example

```
*Distribution, Type=ShellThickness
 slab
 1, 0.1
 100, 0.2
 105, 0.3

*Distribution, Type=ShellThickness
 1:200:5, wall
 0., 0., 0., 0.1
 10., 0., 0., 0.2
 10., 5., 0., 0.3
 0., 5., 0., 0.4
```


## 16.4 *Restart { #restart }

Specifies the source HDB file for a restart input.

```text
*Restart, File=file.hdb
```

##### Keyword line

!!! note ""
    - __File=file:__ HDB file containing the source execution model and saved states. Relative paths use the top-level inp folder.

Use as the first command. The entire source HDB is copied to a separate HDB, and new Steps and definitions are added. Original definitions cannot change and new names must be unique. Select each new Step's starting state with [`Prev`](14-Step.html#restart-state).

##### Example

```text
*Restart, File=A.hdb
*Step, Type=Static, Name=C, Prev=0.4@B
 Uniform, 0.1, 10
```

The parent generation and frame boundary are frozen into the new path. Ordinary Step lists and explicit PostStep/History target ranges retain their semantics; C-only History does not automatically gain ancestor rows. New requests for past observations should use PostHistory when saved fields support them. New Restart requests do not automatically continue original interrupted paths ([execution](../hfAnalyzer/3.1-Running.html#new-step-restart)).
