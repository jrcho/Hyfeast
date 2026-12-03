# 5. *Constraint { #5-constraint }

Constraints are defined using `*Constraint`. Each constraint has a unique name, and duplicate names are not allowed. Constraints include both narrow definitions such as single-point constraints (e.g., support conditions) and multi-point constraints, as well as broader concepts that apply limitations to finite element objects like boundaries or connections. Examples include viscous boundaries or linear springs acting on surfaces without material property changes during the analysis step. Unlike `*Load`, constraints are immediately applied and removed within a `*Step` and do not change characteristics within that step.

Hyfeast uses an automatic selection of slave DOF and over-constraint handling, so common issues in other finite element programs, such as over-constraint problems or the inability to use slave DOFs in multiple constraints, do not occur.

{: #51-constraint }

Define constraints based on the given type.

```
*Constraint, Type=type, Name=name
  ...
```

##### Keyword line
!!! note ""
	- **Type=type:** Specifies the type of constraint. Options include RigidLink, BeamLink, MPC, NodeToSurface, etc.
		* **Support:** Fixed boundary condition (always zero displacement).
		* **RigidLink:** Constrains corresponding DOFs between two nodes.
		* **BeamLink:** Constrains DOFs considering rotation between two nodes.
		* **NodeToSurface:** Constrains nodes, nsets, or surface nodes to another surface.
		* **MPC:** User-defined linear multi-point constraint.
		* **Embedded:** Embeds nodes in the host elements.
		* **Spring:** Connects nodes with springs or dampers.
		* **EarthSpring:** Connects nodes with ground springs or dampers.
		* **SpringBoundary:** Applies springs/dampers to a surface or line (beam or truss elements).
		* **ViscousBoundary:** Models a viscous boundary.
		* **FarField:** Couples the exterior of a layered soil domain to the near-field interface.
		* **AcousticImpedance:** Models an impedance boundary for acoustic elements.
		* **AcousticSolidLink:** Models a linkage between acoustic and solid elements.
		* **AcousticFarField:** Defines a homogeneous acoustic exterior and its reservoir boundaries.

	- **Name=name:** Unique name of the constraint.

## 5.1 *Constraint, Type=Support { #511-constraint-typesupport }

Defines fixed boundary conditions (zero displacement).

```
*Constraint, Type=Support, Name=name
  targetNode, dof, CS=orientation
  targetNGroup, dof, CS=orientation
  ...
```

##### First data line and subsequent data lines
!!! note ""
	- **targetNode:** Node for support boundary condition (required).
	- **targetNGroup:** Node group for support boundary condition(required). The targetNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **dof:** The DOF to constrain. Can be X, Y, Z, RX, RY, RZ, or combinations like X|Y (required).
	- **CS=orientation:** Coordinate system in which the support condition is applied. Specify the name defined via `*CoordinateSystem, Type=Orientation`. If omitted, the global coordinate system (GCS) is used. (optional)

The first entry in the data line searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.

If the same DOF is specified multiple times, only one constraint is applied without error.

A local coordinate system can be specified to define inclined boundary conditions. Internally, this is handled by imposing a multi-point constraint (MPC). Output results are provided in the GCS by default. If results are needed in the local coordinate system, this must be explicitly specified in the `*Print` or `*History` commands. The `*Output` command does not support specifying a local coordinate system, but hfStudio allows postprocessing and conversion of results into a local coordinate system.


##### Example

```
*Constraint, Type=Support, Name=initialBC
 1, X|Y
 all, Z|RX|RY      # all is Nset
 topTopSurface, Z  # topTopSurface is Surface
 201:207:3, Y      # 201:207:3 is a pattern with 201, 204, 207

*Constraint, Type=Support, Name=C
 101, X
 101, X   # OK, but neglected

*CoordinateSystem, Type=Orientation, Name=inc
 1,1,0
 0,1,0

*Constraint, Type=Support, Name=initialBC
 1, X|Y
 5, X, CS=inc
```

## 5.2 *Constraint, Type=RigidLink { #512-constraint-typerigidlink }

Constrains corresponding DOFs between two nodes.

```
*Constraint, Type=RigidLink, Name=name
 slaveNode, masterNode, dof
 slaveNGroup, masterNode, dof
 slaveNGroup, masterNGroup, dof
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- __slaveNode, masterNode:__ the two nodes to be linked (required)
	- __slaveNGroup, masterNode:__ connects all nodes in the slaveNGroup to the masterNode (required). The slaveNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- __slaveNGroup, masterNGroup:__ the two node groups to be linked (required). The closest nodes in each group are matched in a 1:1 manner, so the number of nodes in both groups must be identical. As an exception, if the masterNGroup contains only a single node, this is equivalent to specifying `slaveNGroup, masterNode`, where all nodes in the slaveNGroup are matched to the sole node in the masterNGroup. Both slaveNGroup and masterNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **dof:** DOF to constrain (required). The DOF can be X, Y, Z, RX, RY, RZ, P, etc. Can be combinations like X|RX, Y|RZ, etc.

The `*Constraint, Type=RigidLink` command simply constrains the corresponding DOFs between two nodes.

When using node groups such as slaveNGroup or masterNGroup, each group searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.

##### Example

```
*Constraint, Type=RigidLink, Name=c1
 1, 2, X|Y|Z
 left, right, X
 1:10:2, 101:110:2, Y|RX
```

## 5.3 *Constraint, Type=BeamLink { #513-constraint-typebeamlink }

Constrains DOFs between two nodes considering rotation.

```
*Constraint, Type=BeamLink, Name=name
 slaveNode, masterNode, plane
 slaveNGroup, masterNode, plane
 slaveNGroup, masterNGroup, plane
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- __slaveNode, masterNode:__ the two nodes to be linked (required)
	- __slaveNGroup, masterNode:__ connects all nodes in the slaveNGroup to the masterNode (required). The slaveNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- __slaveNGroup, masterNGroup:__ the two node groups to be linked (required). The closest nodes in each group are matched in a 1:1 manner, so the number of nodes in both groups must be identical. As an exception, if the masterNGroup contains only a single node, this is equivalent to specifying `slaveNGroup, masterNode`, where all nodes in the slaveNGroup are matched to the sole node in the masterNGroup. Both slaveNGroup and masterNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **plane:** Plane to constrain: one of XY, YZ, or ZX (optional). If omitted, no plane is specified.

The `*Constraint, Type=BeamLink` command constrains the DOFs between two nodes considering rotational freedom to simulate rigid body motion. As shown in the figure, it can be used to connect the nodes of a shell to the nodes of a beam when modeling a shell reinforced with beams, or to connect beams that are aligned in parallel.

When using node groups such as slaveNGroup or masterNGroup, each group searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.


![](../../FE-Commands/media/5.2-1.png)
**Fig. 5.2-1.** BeamLink

##### Example

```
*Constraint, Type=BeamLink, Name=c1
 1001, 1002, XY
 left, right
 1:10:2, 101:110:2
```

## 5.4 *Constraint, Type=NodeToSurface { #514-constraint-typenodetosurface }

Constrains nodes, nsets, or surface nodes to another surface.

```
*Constraint, Type=NodeToSurface, Name=name
 slaveNode, masterSurface, dof, radius, searchFlag, springCoef
 slaveNGroup, masterSurface, dof, radius, searchFlag, springCoef
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **slaveNode:** Slave node (required).
	- **slaveNGroup:** Node group used as slave node (required). The slaveNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **masterSurface:** Master surface (required).
	- **dof:** Degrees of freedom to be constrained (required), using combinations such as X, Y, Z. For example, X|Y.
	- **radius:** Effective perpendicular radius from the slave node to the master surface. A value of 0 means infinite radius, implying that no effective perpendicular radius is applied. Default is 0.
	- **searchFlag:** Option for finding perpendiculars, one of One, OneF, All, AllF. Default is One. One applies the constraint to the closest perpendicular found, while All applies the constraint to all found perpendiculars. OneF and AllF correspond to One and All, respectively, but if no perpendicular is found, the constraint is applied to the line segment connecting to the nearest node (F indicates failure handling).
	- **springCoef:** Spring coefficient between the slave node and the perpendicular. A value of 0 means no spring is applied and the constraint is directly imposed. Default is 0.


`*Constraint, Type=NodeToSurface` searches for perpendiculars from the slave node to the master surface and imposes constraints accordingly. When specifying `slaveNset` or `slaveSurface`, each individual node belonging to them is treated as a slave node. The first entry in the data line is checked in the order of `slaveNset`, `slaveSurface`, and `slaveNode`. Since nset and surface are provided as strings, be careful when defining their names. Currently, this works only for translational DOFs.

Through `radius` and `searchFlag`, the method of searching for perpendiculars and applying constraints can be finely controlled. A `radius` of 0 means that no effective perpendicular radius is specified, so perpendiculars are searched for against all faces composing the master surface. If `radius` has a value, only perpendiculars within that distance are considered valid. If exactly one perpendicular is found, the constraint is applied regardless of the `searchFlag`. If multiple perpendiculars are found, `One` and `OneF` select only the closest one, while `All` and `AllF` apply the constraint to all of them. If no perpendicular is found, `OneF` and `AllF` treat the nearest node as the footprint. If no valid connection can be established, the constraint is not applied, and a warning message is written to the log file.

Perpendicular searching is performed via the Newton method on each face composing the master surface, which can be computationally expensive. To improve efficiency, if `radius` is specified, the search is performed only on faces whose axis-aligned bounding box overlaps the box of half-width `2*radius` centered at the slave node. A face larger than `2*radius` is therefore still searched. When `OneF` or `AllF` falls back to a node, the nearest node inside this box is used.

When `springCoef` is specified, a spring is placed between the slave DOF and the perpendicular. Linear stiffness energy from a positive `springCoef` is included in whole-model `ALLESE`. A value of `springCoef=0` is an exact constraint rather than a spring and adds no stored energy. If a sufficiently large spring coefficient is used, constraints can be treated using a penalty method. However, the spring constant applied must be chosen by the user based on eigenfrequency analysis or other suitable methods.



##### Example

```
*Nset, Name=slabLine
 ...

*Nset, Name=mygirder
 ...

*Surface, Type=Element, Name=slaveSurface
 ...

*Surface, Type=Element, Name=slab
 ...


*Constraint, Type=NodeToSurface, Name=C
 slabLine, slab, X|Y|Z
 slaveSurface, slab, X|Y|Z, 0.3, AllF
 mygirder, slab, X|Y|Z, 0.3, OneF
 1:10, slab, X|Y|Z
```

## 5.5 *Constraint, Type=MPC { #515-constraint-typempc }

Defines user-defined linear multi-point constraints.

```
*Constraint, Type=MPC, Name=name
  nodal_expression
  ...
  NGroup1, NGroup2, matching_expression
  ...
```

##### First data line and subsequent data lines
!!! note ""
	- **nodal_expression:** Define one multi-point constraint condition as a string (required).
	- **nset1, nset2, matching_expression:** Generate constraints for each node pair in the two nsets (required).
	- **NGroup1, NGroup2, matching_expression:** Generate multi-point constraint conditions of each node pair given by two NGroup1 and NGroup2(required). Both NGroup1 and NGroup2 can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.

When specifying **nodal_expression**

The relationship between nodal degrees of freedom is defined as a linear combination.
For example, in the expression 2*X2-3*Y3-5*X4, X2 refers to the X degree of freedom of node 2, Y3 refers to the Y degree of freedom of node 3, and X4 refers to the X degree of freedom of node 4. A constraint is imposed so that this expression equals zero.

When specifying **matching_expression**

This option can be applied only when the two node sets have the same size.
The closest pairs of nodes from the two sets are selected, and the specified constraint is imposed.
For example, in the expression 2*X1-3*Y2-5*X1, X1 refers to the X degree of freedom of a node in the first node set, and Y2 refers to the Y degree of freedom of a node in the second node set.
The number following the degree-of-freedom symbols (X, Y, Z, RX, RY, RZ, etc.) must be either 1 or 2.

When using node groups such as NGroup1 or NGroup2, each group searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.


##### Example

```
*Constraint, Type=MPC, Name=Y-Lock
 Y3 - 4*Y4 - 3*RX2              # nodal expression
 left, right, Y1-Y2             # matching expression
 1:3, 101:103, 2*X1-3*Y2-5*X1   # matching expression
```

## 5.6 *Constraint, Type=Embedded { #516-constraint-typeembedded }

Embeds nodes into host elements.

```
*Constraint, Type=Embedded, Name=name
 targetNode, hostElset
 targetNGroup, hostElset
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **targetNode:** Node for support boundary condition (required).
	- **targetNGroup:** Node group for support boundary condition(required). The targetNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **hostElset:** Host elset

The `*Constraint, Type=Embedded` command embeds nodes into host elements by finding the host element that contains the node and constraining the node based on the host element's shape function. This is often used to model reinforcement bars within solid elements.

The first entry in the data line searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.


##### Example

```
*Element, Type=T3D2
 1, 1,2
 2, 2,3

*Nset, Name=LineNodes
 1,2,3

*Constraint, Type=Embedded, Name=embed
 LineNodes, beam
```



## 5.7 *Constraint, Type=Spring { #517-constraint-typespring }

Connects nodes with springs or dampers.

```
*Constraint, Type=Spring, Name=name
 slaveNode, masterNode, K=kx,ky,kz, C=cx,cy,cz, CS=cs
 slaveNGroup, masterNode, K=kx,ky,kz, C=cx,cy,cz, CS=cs
 slaveNGroup, masterNGroup, K=kx,ky,kz, C=cx,cy,cz, CS=cs
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- __slaveNode, masterNode:__ the two nodes to be connected by spring/damper (required)
	- __slaveNGroup, masterNode:__ connects all nodes in the slaveNGroup to the masterNode by spring/damper (required). The slaveNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- __slaveNGroup, masterNGroup:__ the two node groups to be connected by spring/damper (required). The closest nodes in each group are matched in a 1:1 manner, so the number of nodes in both groups must be identical. As an exception, if the masterNGroup contains only a single node, this is equivalent to specifying `slaveNGroup, masterNode`, where all nodes in the slaveNGroup are matched to the sole node in the masterNGroup. Both slaveNGroup and masterNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **K=kx, ky, kz:** Spring constants in each direction [F/L]. Default is 0.
	- **C=cx, cy, cz:** Damping coefficients in each direction [F*T/L]. Default is 0.
	- **CS=cs:** Coordinate system for the springs(`*CoordinateSystem, Type=Orientation`). If not specified, GCS is used.

Unlike `*Element, Type=Spring`, no element IDs are required. However, only linear springs/dampers are supported. Stiffness energy is included in whole-model `ALLESE`, while damping coefficients are excluded. Because the constraint has no element ID, it does not produce an individual element `ESE` result.

When using node groups such as slaveNGroup or masterNGroup, each group searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.


##### Example

```
*Constraint, Type=Spring, Name=connection1
 L1, L2, K=0,100,100
 L3, L4, K=0,100,100

*CoordinateSystem, Type=Orientation, Name=cs1
  2,1,0
  3,0,1

*Constraint, Type=Spring, Name=connection2
 bottomNodes, topNodes, K=0,100,100, CS=cs1
 1:10:2, 101:110:2, K=0,100,100, CS=cs1
```

## 5.8 *Constraint, Type=EarthSpring { #518-constraint-typeearthspring }

Connects ground springs or dampers to a node.

```
*Constraint, Type=EarthSpring, Name=name
 targetNode, K=kx,ky,kz, C=cx,cy,cz, CS=cs
 targetNGroup, K=kx,ky,kz, C=cx,cy,cz, CS=cs
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **targetNode:** Node for support boundary condition (required).
	- **targetNGroup:** Node group for support boundary condition(required). The targetNGroup can be specified as an nset, a surface, or a node number pattern (`start:end:spacing`, with `spacing=1` being optional). If a surface is specified, it refers to all nodes that belong to that surface.
	- **K=kx,ky,kz:** Spring constants in each direction [F/L]. Default is 0.
	- **C=cx,cy,cz:** Damping coefficients in each direction [F*T/L]. Default is 0.
	- **CS=cs:** Coordinate system for the springs(`*CoordinateSystem, Type=Orientation`). If not specified, GCS is used.

Using `*Constraint, Type=EarthSpring` allows spring connections between nodes without the need for element IDs, unlike `*Element, Type=EarthSpring`. However, it only supports linear springs/dampers and does not provide rigid arms or allow calculation of internal forces in the springs/dampers. Stiffness energy is included in whole-model `ALLESE`, while damping coefficients are excluded. Because the constraint has no element ID, it does not produce an individual element `ESE` result.

The first entry in the data line searches for possible targets in the order of nset, surface, node number pattern, or node number. Note that predefined nset or surface names may consist of numbers, so caution is required.

##### Example

```
*Constraint, Type=EarthSpring, Name=connection1
 L1, K=0,100,100, C=0,20,30
 1:10, K=0,100,100

*CoordinateSystem, Type=Orientation, Name=cs1
  2,1,0
  3,0,1

*Constraint, Type=EarthSpring, Name=connection2
 bottomNodes, K=0,100,100, CS=cs1
```


## 5.9 *Constraint, Type=SpringBoundary { #519-constraint-typespringboundary }

Springs or dampers distributed along the surface of elements, beam elements, or truss elements.

```
*Constraint, Type=SpringBoundary, Name=name
 surface|line, K=kx, ky, kz, C=cx, cy, cz, CS=GCS|ECS|cs
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **surface|line:** Target surface or line made up of beam or truss elements.
	- **K=kx,ky,kz:** Distributed spring constants in each direction. Units are $F/L^3$ for a surface and $F/L^2$ for a line. Default is 0.
	- **C=cx,cy,cz:** Distributed damping coefficients in each direction. Units are $FT/L^3$ for a surface and $FT/L^2$ for a line. Default is 0.
	- **CS=GCS|ECS|cs:** Coordinate system to be used. GCS is the global coordinate system, ECS is the local coordinate system of the target surface or line element, and `cs` is a user-defined coordinate system specified by `*CoordinateSystem, Type=Orientation`. Default is GCS.


`SpringBoundary` is used to model distributed springs or dampers on boundary surfaces. Unlike `EarthSpring`, which is used for individual springs/dampers, `SpringBoundary` can be easily applied to surfaces or lines composed of beam or truss elements. In 3D, spring constants and damping coefficients in all three directions are used, while in 2D, only kx, ky or cx, cy are applied. Stiffness energy is included in whole-model `ALLESE`, while damping coefficients are excluded. Because the constraint has no element ID, it does not produce an individual element `ESE` result. ECS refers to the local coordinate system for the surface or line, and GCS refers to the global coordinate system. You can also define a custom coordinate system using `*CoordinateSystem, Type=Orientation`.

![](../../FE-Commands/media/5.2-2.png)
**Fig. 5.2-2.** ECS of SpringBoundary and ViscousBoundary in 3D space

##### Example

```
*Constraint, Type=SpringBoundary, Name=farBC1
 bottom, K=0,0,100
 wall, K=100,0,0, CS=ECS
```


## 5.10 *Constraint, Type=ViscousBoundary { #5110-constraint-typeviscousboundary }

Viscous boundary

```
*Constraint, Type=ViscousBoundary, Name=name
 surface, density, cp, cs
 surface
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **density, cp, cs:** target surface, density [F*T^2/L^4], P-wave velocity (cp) [L/T], and S-wave velocity (cs) [L/T].
	- **surface:** The target surface. Density, cp, and cs are automatically calculated from the elements connected to the surface, which must be solid elements using IsoElasticity as their material property.

`ViscousBoundary` is used to model viscous boundaries applied to surfaces during dynamic analysis. Although damping can be specified with `C` and `CS=ECS` of `*Constraint, Type=SpringBoundary`, this command allows for more convenient specification of density and velocity, or automatic calculation from the connected elements. The damping coefficient per unit area is $\rho c_p$ in the surface's normal direction and $\rho c_s$ in the in-plane directions. It operates in three directions (normal and two shear directions) for 3D solid element surfaces, and in the normal and shear directions for 2D or axisymmetric solid elements. `ViscousBoundary` can only be applied to surfaces composed of solid elements and cannot be applied to surfaces composed of shell elements or lines composed of beam or truss elements. It cannot be used redundantly on the same surface.

If density, cp, and cs are not directly provided, they will be calculated from the material properties of the elements forming the surface, which must use IsoElasticity.

$$
c_p = \sqrt{M/\rho}, ~~\textrm{where}~~ M=\lambda+2G=\frac{E(1-\nu)}{(1+\nu)(1-2\nu)},
$$

$$
c_s = \sqrt{G/\rho}, ~~\textrm{where}~~G=\frac{E}{2(1+\nu)}
$$

##### Example

```
*Constraint, Type=ViscousBoundary, Name=farBC1
 side1
 side2

*Constraint, Type=ViscousBoundary, Name=farBC2
 side1                    # Calculating density, Vp, and Vs from the material model of the elements forming side1.
 side2, 1800, 300, 40      # Manually specifying density, cp, and cs.
```


## 5.11 *Constraint, Type=FarField { #farfield }

Models the exterior of a layered soil domain with `SimplePMDL` or `PMDL`. The near field and far field have independent meshes. The constraint interpolates interface motion from the near-field surface nodes.

As shown in Fig. 5.2-3, with `RigidBedrock` the far field lies only beside the near field. With `HalfSpace` it surrounds the sides and bottom of the near field. When a [DRM load](6-Load.html#drm-farfield) is applied, the first far-field layer next to the interface receives the effective forces.

![](../../FE-Commands/media/5.2-3.png)
**Fig. 5.2-3.** FarField constraint as a super element: (a) rigid bedrock, (b) elastic half space

**2D**

```text
*Constraint, Type=FarField, Name=name
 surfaceNX, surfacePX[, SimplePMDL|PMDL]
 X, xmin, xmax, nx, dxFar, nxFar
 yTop, f0
 E, nu, rho, xi, h, nv
 ...
 baseCondition
```

**3D**

```text
*Constraint, Type=FarField, Name=name
 surfaceNX, surfacePX, surfaceNY, surfacePY[, SimplePMDL|PMDL]
 X, xmin, xmax, nx, dxFar, nxFar
 Y, ymin, ymax, ny, dyFar, nyFar
 zTop, f0
 E, nu, rho, xi, h, nv
 ...
 baseCondition
```

##### First data line and subsequent data lines
!!! note ""
	- **surfaceNX, surfacePX, surfaceNY, surfacePY:** Names of the near-field side surfaces. Enter the negative and positive X sides first. In 3D, append the negative and positive Y sides. Define each surface beforehand as a line in 2D or a face in 3D covering the entire side. Surfaces sharing an edge must define the same near-field motion there. Avoid a duplicate `NodeToSurface` connection on the same interface.
	- **SimplePMDL|PMDL:** After the side surface names, specify `SimplePMDL` (the default) or `PMDL`. `PML` is reserved and produces an input error.
		- `PMDL` uses the same data lines and automatically extends the user-specified far-field layers with real-length layers followed by two complex-length layers.
		- The automatic real-length side layers start at the smallest vertical subdivision of the side soil column. The length doubles up to eight times the full column depth, with two layers of each length. With `HalfSpace`, the side column includes the user-specified lower far-field layers. The two complex-length layers use the travel-time averages of the column's shear-wave and compression-wave speeds, in that order.
		- The same placement rule applies to the automatic real-length layers at the `HalfSpace` bottom. The starting length is the smallest horizontal subdivision of the near field, and the upper limit is eight times the largest near-field half-width. The two complex-length layers use the half-space shear-wave and compression-wave speeds, in that order.
	- **X, Y:** In 2D, use an `X` line with two side surfaces. In 3D, use an `X` line followed by a `Y` line with four side surfaces. On each line, enter the minimum and maximum near-field coordinates [L], the subdivision count within that interval, the width of one exterior cell [L], and the number of exterior cells on each side. The minimum must be less than the maximum. Use a positive width and positive integer counts.
	- **yTop, zTop, f0:** Enter the ground-surface Y coordinate in 2D or Z coordinate in 3D [L], followed by the positive reference frequency [1/T].
	- **E, nu, rho, xi, h, nv:** Enter at least one soil layer, one line per layer from the ground surface downward. E is the positive elastic modulus [F/L²], nu is Poisson’s ratio ($-1<\nu<0.5$), rho is positive mass density [F·T²/L⁴], and xi is the nonnegative damping ratio. h is the positive layer thickness [L], and nv is the positive integer number of vertical subdivisions. All numeric values must be finite.
	- **baseCondition:** In both 2D and 3D, enter one of the following as the last data line.
		- `RigidBedrock, bottomNSet, FreeScatteredBase|FixedScatteredBase` — Specify a previously defined, nonempty near-field bottom node set with all nodes at the bottom elevation. `FreeScatteredBase` leaves scattered motion free at exterior base points. `FixedScatteredBase` sets their scattered translations to zero. In both cases, base points on the near-field interface follow the interpolated total near-field displacement.
		- `HalfSpace, bottomSurface, E, nu, rho, xi, dvFar, nvFar` — Specify a surface covering the entire near-field bottom, followed by the material properties of the lower exterior, the thickness of one cell [L], and the positive integer cell count.

Activate the FarField by name with `*Activate, Type=Constraint`. In `Static` and natural-frequency extraction (`Frequency`) steps, both formulations treat the far field as elastic layers and set all translations to zero on its exterior sides and bottom. The free surface is fixed only where it meets an exterior side, and interface points follow the near-field displacement. Specify near-field base supports separately. These steps skip DRM effective forces and prescribed base motion even when the FarField seismic load belongs to the active load list.

In a `Dynamic` step, `SimplePMDL` uses the specified base condition and a viscous boundary at the outer edge of the far field. `PMDL` fixes the outer edge in every step and uses no viscous boundary there.

Violating any of the following `PMDL` requirements produces an input error.

- With `RigidBedrock`, specify `FixedScatteredBase`. `FreeScatteredBase` is available with `SimplePMDL`.
- Use direct time integration in a `Dynamic` step with HHT or the Newmark average-acceleration method ($\gamma=0.5$, $\beta=0.25$). Modal and frequency-domain dynamic analysis are unsupported.
- In a `Dynamic` step, at least one Rayleigh damping coefficient applied to the FarField must be positive. Activate the FarField, then name it in `*RayleighDamping, Scope=Constraint`, or set system-wide damping with `*RayleighDamping, Scope=System`.
- An active `PMDL` FarField and `*Load, Type=SeismicRelative` cannot be used in the same `Dynamic` step.

For seismic excitation, activate a [`DRM`](6-Load.html#drm-farfield) load that refers to this constraint.

##### Example

```text
*Constraint, Type=FarField, Name=Exterior
 Soil-NX, Soil-PX, SimplePMDL
 X, -20, 20, 20, 8, 10
 0, 1.6666667
 2.133333333E+08, 0.3333333333, 2000, 0.02, 30, 15
 HalfSpace, Soil-NY, 8.533333333E+08, 0.3333333333, 2000, 0.02, 8, 10

*Step, Type=Dynamic, Name=Shaking
 Uniform, 0.02, 500
*Activate, Type=Element
 Soil
*Activate, Type=Constraint
 Exterior
```

The following `PMDL` example uses the previously defined near-field side surfaces `Soil-NX` and `Soil-PX`, the bottom node set `Base`, and the element set `Soil`.

```text
*Constraint, Type=FarField, Name=Exterior
 Soil-NX, Soil-PX, PMDL
 X, -4, 4, 4, 2, 2
 0, 2
 2.133333333E+08, 0.3333333333, 2000, 0.02, 8, 4
 RigidBedrock, Base, FixedScatteredBase
*Constraint, Type=Support, Name=FixedBase
 Base, X|Y

*Step, Type=Dynamic, Name=Response
 Uniform, 0.005, 400
*Activate, Type=Element
 Soil
*Activate, Type=Constraint
 Exterior, FixedBase
*RayleighDamping, Scope=Constraint
 Direct, 0, 0.0038197, Exterior
```

## 5.12 *Constraint, Type=AcousticImpedance { #5112-constraint-typeacousticimpedance }

Impedance boundary for acoustic elements.

```
*Constraint, Type=AcousticImpedance, Name=name
 surface, a, b
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **surface:** The target surface.
	- **a, b:** impedance coefficients [a: T^2/L, b: T/L]. `a` must be finite and nonnegative.

`AcousticImpedance` is used to apply impedance boundaries for acoustic elements when modeling fluid, such as sloshing conditions at free surfaces or radiation damping in an infinite domain. The surface must be defined as the outward normal of the acoustic region. In mathematically, this command represents

$$
\frac{\partial p}{\partial n} = -a\ddot{p} - b\dot{p}
$$

This command is only available in `*Step, Type=Dynamic` and `*Step, Type=Frequency`. For more details, refer to the "[Acoustic Solid Elements](4-Element-Specification/4.7-AcousticSolid.html)" section.

Stored energy from every positive `a` term in active `AcousticImpedance` constraints is included in whole-model `ALLESE`. During modal-energy evaluation it is also summed into `FSE`. The `b` term is dissipative and contributes no stored energy. Enter a gravity free surface as `a=1/g`, `b=0`; a radiation boundary with `a=0` contributes nothing to `FSE`, and a negative `a` is not allowed. To prevent duplicate boundary-matrix assembly, the same physical face cannot appear in more than one active `AcousticImpedance`.

##### Example

```
*Constraint, Type=AcousticImpedance, Name=sloshing
 freeSurface, 1/9.81, 0   # surface, a, b

*Constraint, Type=AcousticImpedance, Name=farBC
 radiationBoundary, 0, 1.2/1480   # surface, a, b
```


## 5.13 *Constraint, Type=AcousticSolidLink { #5113-constraint-typeacousticsolidlink }

Linkage between acoustic and solid elements.

```
*Constraint, Type=AcousticSolidLink, Name=name
 surface, density
 acousticSurface, solidSurface, density, radius, formulation
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- **surface:** Shared surface of the acoustic media and solid.
	- **acousticSurface, solidSurface:** Surface of the acoustic media and surface of the solid.
	- **density:** The density of the acoustic media [F*T^2/L^4].
	- **radius:** The effective radius for the normal vector from the acoustic surface nodes/material points to the solid surface [L]. A value of 0 indicates an infinite radius, meaning no radius is applied. Default is 0. For an unaligned mesh with `UseConstraint`, a positive radius limits the intersection search to solid faces whose axis-aligned bounding box overlaps the box of half-width `2*radius` centered at the acoustic node, and the nearest intersection whose distance along the normal is less than radius is used. If no such intersection is found, the nearest node inside the same box is used. With 0, all faces are searched and the nearest intersection is used.
	- **formulation:** The method for handling unaligned mesh. Either `UseConstraint` or `UseIntegration`. `UseConstraint` generates normal direction DOFs at nodes of the acoustic surface, while `UseIntegration` increases the integration order. The default: `UseConstraint`.

`AcousticSolidLink` is used when considering the interaction between acoustic and solid elements, adding effects to both the mass and stiffness matrices. When a `SeismicRelative` load exists, it also calculates the resulting external forces. This constraint is used for fluid-structure interaction analysis or to input seismic loads for fluids. It is only available in `*Step, Type=Dynamic` and `*Step, Type=Frequency`.

▪ Aligned mesh: the fluid and solid boundary surfaces are the same

- Assign surface and density in the data line.
- The normal of the surface must be the outward normal of the fluid domain.
- A face with no node that has displacement DOFs is left out of the coupling, and it is an error when every face is left out. To impose ground motion on a rigid wall with only pressure DOFs, link a fixed solid with `UseConstraint` or use `Boundary, face, Ground` of `*Constraint, Type=AcousticFarField`.

▪ Unaligned mesh: the fluid and solid boundary surfaces differ

- Assign acousticSurface, solidSurface, density, radius, and formulation in the data line.
- The formulation is selected by `UseConstraint` or `UseIntegration`.

▪ Unaligned mesh with `UseConstraint`

- Assign acousticSurface, solidSurface, density, and radius in the data line.
- A normal displacement DOF is generated internally at each node (point A) on the boundary of the fluid domain. The intersection (point B) along the normal toward solidSurface is found, and a constraint makes points A and B move together in the normal direction.
- Where the fluid boundary has a kink, the normal at the kink node is the average of the normals of the meeting faces.
- If radius is 0, all of solidSurface is searched for the intersection B, and the nearest one is used when there are several.
- A radius limits the valid intersection distance and also shortens the search. See the `radius` field above for the search range.

![](../../FE-Commands/media/5.2-4.png)
**Fig. 5.2-4.** Constraint in case of unaligned mesh

▪ Unaligned mesh with `UseIntegration`

- When the meshes along the fluid surface do not match, integrating a piecewise continuous function is required. This option does so by raising the integration order.
- Unlike `UseConstraint`, no extra DOFs are introduced and constraint processing time is saved, but assembling the element matrices takes more time.

##### Example

```
*Constraint, Type=AcousticSolidLink, Name=acousticSolidLink
 damUpstream, 1000
 damBottom, 1000
 leftWater, tankRight, 1000
 water, tank, 1000, 5
```

## 5.14 *Constraint, Type=AcousticFarField { #acousticfarfield }

Defines the acoustic far field of a homogeneous compressible fluid extending along one axis.

As shown in Fig. 5.2-5, the far field consists of acoustic element layers along the propagation direction. The inlet pressures $\mathbf{p}_b$ are shared with the near field, and the far field owns the interior pressures $\mathbf{p}_e$. The radiation end carries the viscous condition $\partial p/\partial n=-\dot{p}/c$.

![](../../FE-Commands/media/5.2-5.png)
**Fig. 5.2-5.** AcousticFarField as a super element

**2D**

```text
*Constraint, Type=AcousticFarField, Name=name
 Material, material
 Thickness, t
 X, x0, x1, nx1[, x2, nx2, ...]
 Y, y0, y1, ny1[, y2, ny2, ...]
 Propagation, +X|-X|+Y|-Y
 [Mass, Consistent|Lumped]
 Port, portType, target
 [Boundary, face, boundaryType[, ...]]
```

**3D**

```text
*Constraint, Type=AcousticFarField, Name=name
 Material, material
 X, x0, x1, nx1[, x2, nx2, ...]
 Y, y0, y1, ny1[, y2, ny2, ...]
 Z, z0, z1, nz1[, z2, nz2, ...]
 Propagation, +X|-X|+Y|-Y|+Z|-Z
 [Mass, Consistent|Lumped]
 Port, portType, target
 [Boundary, face, boundaryType[, ...]]
```

##### First data line and subsequent data lines
!!! note ""
	- **Material, material:** Name of a previously defined acoustic material. Density $\rho$ and bulk modulus $B$ must be positive.
	- **Thickness, t:** Positive out-of-plane thickness [L] of a 2D reservoir. Omit this line in 3D.
	- **X, Y, Z:** Grid coordinates [L] and subdivision counts along the global axes. Enter the starting coordinate followed by one or more pairs of end coordinate and positive integer subdivision count. Coordinates must increase along each axis.
	- **Propagation:** Direction from the inlet to the radiation boundary. For example, with `+X` the inlet is at the minimum X coordinate and the radiation boundary is at the maximum. The terminal viscous coefficient is $1/c$, where the sound speed is $c=\sqrt{B/\rho}$.
	- **Mass:** Fluid volume mass matrix. The default is `Consistent`. Use `Lumped` for a lumped mass matrix.
	- **Port:** Active acoustic elements sharing inlet pressure must match the far field in dimension, density, bulk modulus and, in 2D, thickness. Choose one inlet connection.
		- `Port, Nodes, nset` — Specify a node set whose nodes match the inlet grid points one to one by position.
		- `Port, Pressure, surface` — Specify linear near-field acoustic element faces that cover the entire inlet in its plane. Activate their elements in the step. The same faces cannot carry an active `AcousticImpedance` or `AcousticSolidLink`, and this inlet cannot have a `Boundary` line.
	- **Boundary, face:** Specify at most one condition per face. `NX` and `PX` denote the minimum and maximum X faces. The same naming convention applies to Y and Z. The radiation boundary accepts `Solid` or `Ground` as an additional condition. A side wall or bottom with no assigned condition has zero total normal acceleration.
		- `Boundary, face, Release` — Set dynamic pressure to zero on this face.
		- `Boundary, face, Sloshing, g` — Specify positive gravitational acceleration [L/T²] on the horizontal free surface. Use `PY` in 2D or `PZ` in 3D.
		- `Boundary, face, Ground` — Apply the normal acceleration from an active `SeismicRelative` load to a rigid wall moving with the ground.
		- `Boundary, face, Aligned` — Couple pressure to normal translation at the same nodes of a `Nodes` inlet. Nodes without an active normal translation contribute no coupling, and an inlet where no node has one is an error. Use `Ground` to impose rigid-wall ground motion at a pressure-only inlet.
		- `Boundary, face, Solid, surface, UseConstraint|UseIntegration[, radius]` — Couple the fluid face to a structural surface. Define the surface beforehand and activate its structural elements in the step. Input validation checks projection onto all specified structural surfaces, including those of inactive far fields. An omitted or zero search radius [L] gives an unlimited search distance.

Activate the far field by name with `*Activate, Type=Constraint` in a direct-integration `Dynamic` or a `Frequency` step. Frequency extraction uses mass and stiffness and omits the terminal viscous term. In a dynamic step, specify the far-field name in `*RayleighDamping, Scope=Constraint` after activation to damp the fluid volume. Use `Scope=System` to damp the full coupled matrices, including the free surface and structural coupling.

Fig. 5.2-6 shows two ways to connect the far field in a dam-reservoir model. In (a), the far field is connected to the end face of the near-field acoustic elements with `Port, Pressure`. In (b), the far-field inlet lies on the upstream dam face and is connected with `Port, Nodes` and `Boundary, NX, Solid`.

![](../../FE-Commands/media/5.2-6.png)
**Fig. 5.2-6.** Reservoir far field in a dam-reservoir model

##### Example

This 2D reservoir is 100 m deep. Its 11 inlet nodes form `water-NX`, which couples to the upstream dam face `DamUpstream`. Waves radiate in the $+X$ direction.

```text
*Constraint, Type=AcousticFarField, Name=Reservoir
 Material, water
 Thickness, 1
 X, 0, 5000, 100
 Y, 0, 100, 10
 Propagation, +X
 Port, Nodes, water-NX
 Boundary, NX, Solid, DamUpstream, UseConstraint, 0
 Boundary, PY, Sloshing, 9.81
```
