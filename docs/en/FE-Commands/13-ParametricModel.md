# 13. *ParametricModel { #parametric-model }

`*ParametricModel` uses a shape type and parameters such as dimensions and divisions to generate finite element modeling objects. Keeping the model lets you edit its parameters and regenerate the objects it owns. In hfStudio, choose **Model > ParametricModel...** to open this command.


```
*ParametricModel, Type=type[, Generate], Name=name
  ...
```
##### Keyword line
!!! note ""
    - __Type=type:__ Type of model (required)

        * __Block2D:__ Generates a rectangular mesh using 2D solid elements
        * __Block3D:__ Generates a rectangular mesh using 3D solid elements
		* __Cylinder:__ Generates a cylinder mesh using 3D solid elements
        * __Wall:__ Generates a rectangular mesh using shell elements
        * __RectangularTank:__ Generates a rectangular tank mesh using shell elements
		* __CylindericalTank:__ Generates a cylinderical tank mesh using shell elements
        * __CurveExtrusion:__ Generate a shell-element mesh by extruding a 2D cross-section curve along a spline path

    - __Generate:__ Generates the nodes, elements, sets and surfaces once. Omit this flag to keep the parametric model and retain its `*ParametricModel` statement in input saved by hfStudio and in the input stored in the HDB.
    - __Name=name:__ Model name (required). Generated node sets, element sets and surfaces use it as their base name.

##### Owned and referenced objects { #model-ownership-and-references }

A model **owns** the objects its type generates. It **references** an existing object when a data line names that object for use by the model. Referenced objects are defined outside the model and can be shared by several models.

| Object types | Ownership and references | Available model types |
| --- | --- | --- |
| Nodes, elements, their properties, node sets, element sets, and surfaces | The model owns the objects its type generates. | Each type generates nodes, elements, and sets. Surface generation depends on the type. `Wall` generates no separate surfaces. |
| Constraints, loads, and sensors | The model can own these objects when its type generates them. | Define constraints, loads, and sensors for meshes from the current types with separate commands. |
| Geometry, sections, materials, functions, and coordinate systems | The model owns new definitions its type generates and can reference existing definitions its type supports. | Data lines take section names and, for `CurveExtrusion`, a spline name. The model uses materials through sections and the spline's reference coordinate system through the spline. The `Wall` data line specifies its local coordinate system by origin and axes. |
| Analysis steps and output (`*Step`, `*History`, etc.) and input-wide settings (`*Environment`, `*Parameter`, `*Include`, `*Restart`, etc.) | Define these outside the model. | Use the model's data lines for the generation parameters of the selected `Type`. |

Place definitions referenced by name **before** `*ParametricModel`. Commands that follow can use the generated node and element numbers and the generated set and surface names directly. For example, the [Block2D example](#block2d) assigns the previously defined section `solid` to `Cant`. The following `*Constraint` uses the generated surface `Cant-NX` as its support target. The constraint is defined outside the model and references the surface.

If a command after `*ParametricModel` changes the model's nodes, elements, sets or surfaces, a `*Note` message reports that the model has become ordinary nodes and elements. This happens, for example, when `*Distribution, Type=Section` assigns a section to its elements or `*Node` adds to its node set, so specify any section you want to keep as part of the model on the `*ParametricModel` data line. You can edit a kept model in [hfStudio's ParametricModel panel](../hfStudio/2.5-Model.html#model-generator).

Use the [FarField constraint](5-Constraint.html#farfield) to define the exterior of a layered soil domain.

The generated node and element numbers must be within 1–2147483647. A model that passes this range is refused, also with an Auto start number.

## 13.1 *ParametricModel, Type=Block2D { #block2d }

Generates a rectangular mesh using 2D solid elements.


```
*ParametricModel, Type=Block2D[, Generate], Name=name
 startNodeId, startElementId, elementType[, section]
 x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}
 y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}
 ix1, iy1, ...
```

##### First data line
!!! note ""
    - __startNodeId, startElementId:__ Starting node and element numbers. Use "Auto" for automatic calculation.
    - __elementType:__ Type of element to apply, such as CPS4, AC2D4, etc., for 2D rectangular solid elements.
    - __section:__ Section to apply (optional; if omitted, no section is applied to the elements).

##### Second and third data lines
!!! note ""
    - __x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}__: x range and number of elements.
    - __y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}__: y range and number of elements.

##### Fourth data line (optional)
!!! note ""
    - __ix, iy, ...__: Block numbers to be deleted (ix, iy).

This command generates entities such as nsets, elsets, and surfaces in addition to nodes and elements.

- Nset: `name` (all nodes)
- Elset: `name` (all elements)
- Surface: `name` (all outer surfaces), `name-NX` (surface where X=xmin), `name-PX` (surface where X=xmax), `name-NY` (surface where Y=ymin), `name-PY` (surface where Y=ymax). If there are blocks to be deleted, surfaces adjacent to the deleted regions are created as `name-i-j-PX`, `name-i-j-NX`, `name-i-j-PY`, `name-i-j-NY`, where i and j are the numbers of the deleted regions.


![](../../FE-Commands/media/13.1.png)
**Figure 13.1** Block2D mesh generation


##### Example

```
*Material, Type=IsoElasticity, Name=steel
 2E6, 0.2

*Section, Type=Solid, Name=solid
 steel, 0.1

*ParametricModel, Type=Block2D, Name=Cant
 1, 1, CPS4, solid    # Generate elements with solid section
 0, 20, 10
 0, 4, 4

*Constraint, Type=Support, Name=FixCant
 Cant-NX, X|Y

*ParametricModel, Type=Block2D, Name=CantX
 Auto, Auto, CPS4    # Generate elements without section
 0, 20, 10
 0, 4, 4

*Distribution, Type=Section  # Assign the section before analysis
 CantX, solid
```

## 13.2 *ParametricModel, Type=Block3D

Generates a rectangular mesh using 3D solid elements.


```
*ParametricModel, Type=Block3D[, Generate], Name=name
 startNodeId, startElementId, elementType[, section]
 x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}
 y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}
 z1, z2, ..., z{n+1}, nz1, nz2, ..., nz{n}
 ix, iy, iz, ...
```
##### First data line
!!! note ""
    - __startNodeId, startElementId:__ Starting node and element numbers. Use "Auto" for automatic calculation.
    - __elementType:__ Type of element to apply, such as C3D8, AC3D8, etc., for 3D hexahedral solid elements.
    - __section:__ Section to apply (optional; if omitted, no section is applied to the elements).

##### Second, third, and fourth data lines
!!! note ""
    - __x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}__: x range and number of elements.
    - __y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}__: y range and number of elements.
    - __z1, z2, ..., z{n+1}, nz1, nz2, ..., nz{n}__: z range and number of elements.

##### Fifth data line (optional)
!!! note ""
    - __ix, iy, iz, ...__: Block numbers to be deleted (ix, iy, iz).

This command generates entities such as nsets, elsets, and surfaces in addition to nodes and elements.

- Nset: `name` (all nodes)
- Elset: `name` (all elements)
- Surface: `name` (all outer surfaces), `name-NX` (surface where X=xmin), `name-PX` (surface where X=xmax), `name-NY` (surface where Y=ymin), `name-PY` (surface where Y=ymax), `name-NZ` (surface where Z=zmin), `name-PZ` (surface where Z=zmax), If there are blocks to be deleted, surfaces adjacent to the deleted regions are created as `name-i-j-k-PX`, `name-i-j-k-NX`, `name-i-j-k-PY`, `name-i-j-k-NY`, `name-i-j-k-NZ`, `name-i-j-k-PZ`, where i, j, and k are the numbers of the deleted regions.


![](../../FE-Commands/media/13.2.png)
**Figure 13.2** Block3D mesh generation



##### Example

```
*Material, Type=IsoElasticity, Name=steel
 2E6, 0.2

*Section, Type=Solid, Name=solid
 steel, 1

*ParametricModel, Type=Block3D, Name=Cant
 1, 1, C3D8, solid  # Generate elements with solid section
 0, 20, 10
 0, 4, 4
 0, 2, 2

*ParametricModel, Type=Block3D, Name=CantX
 Auto, Auto, C3D8    # Generate elements without section
 0, 20, 10
 0, 4, 4
 0, 2, 2

*Distribution, Type=Section  # Assign the section before analysis
 CantX, solid
```

## 13.3 *ParametricModel, Type=Cylinder

Creates a cylindrical mesh.

```
*ParametricModel, Type=Cylinder[, Generate], Name=name
 startNodeId, startElementId, elementType[, section]
 x0, y0, z0, R, nseg
 h1, h2, ..., h{n}, nh1, nh2, ... nh{n}
```

##### First data line
!!! note ""
	- __startNodeId, startElementId__: Starting node and element IDs. Use "Auto" for automatic calculation.
	- __elementType__: Type of the element to apply, such as 3D hexahedral solid elements like C3D8, AC3D8.
	- __section__: Section to be applied (optional; if omitted, no section is applied to the elements).

##### Second data line
!!! note ""
	- __x0, y0, z0__: Origin coordinates.
	- __R__: Radius in the xy-plane.
	- __nseg__: Number of segments along a quarter of the outer circle (optional, default 4).

##### Third data line
!!! note ""
	- __h1, h2, ... h{n}, nh1, nh2, ..., nh__: Heights in the z-direction and the number of elements along each height.

In addition to nodes and elements, the command generates other entities like nsets, elsets, and surfaces:

- Nset : name (all nodes)
- Elset : name (all elements)
- Surface : name (all outer surfaces), name-Top(top surface), name-Bottom(bottom surface), name-Side(side surface)

![A meshed disk extruded into five layers of hexahedral elements](../../FE-Commands/media/13.3.png)
**Figure 13.3** Cylinder radius and element counts around a quarter circle and along the height

##### Example

```
*Material, Type=Acoustic, Name=Water
 2190.4E+6, 1000   # bulkModulus, density  ... compressible

*Section, Type=Solid, Name=Water
 Water, 1   # thickness


*ParametricModel, Type=Cylinder, Name=Water
 auto, auto, AC3D8, Water
 0,0,0,18.3,4  # x0, y0, z0, R, nseg
 12.2,5         # h1,...,nh1,...
```


## 13.4 *ParametricModel, Type=Wall

Generates a rectangular mesh using shell elements.


```
*ParametricModel, Type=Wall[, Generate], Name=name
 startNodeId, startElementId, elementType[, section]
 ox, oy, oz, x1, x2, x3, y1, y2, y3
 lxmin, lxmax, nlx
 lymin, lymax, nly
```

##### First data line
!!! note ""
    - __startNodeId, startElementId:__ Starting node and element numbers. Use "Auto" for automatic calculation.
    - __elementType:__ Type of element to apply, such as 4-node shell elements (S4, S4F, etc.) or 8-node solid shells (CS8).
    - __section:__ Section to apply (optional; if omitted, no section is applied to the elements).

##### Second data line
!!! note ""
    - __ox, oy, oz:__ Reference point of the local coordinate system.
    - __x1, x2, x3:__ Defines the x-axis of the local coordinate system.
    - __y1, y2, y3:__ Another vector defining the plane of the local coordinate system. The axes are created as z = x × y and y = z × x.

##### Third and fourth data lines
!!! note ""
    - __lxmin, lxmax, nlx:__ Range and number of elements for the first axis (local x) in the local coordinate system.
    - __lymin, lymax, nly:__ Range and number of elements for the second axis (local y) in the local coordinate system.

This command generates entities such as nsets and elsets in addition to nodes and elements.

- Nset: `name` (all nodes)
- Elset: `name` (all elements)

When applying CS8 elements, a single layer of solid shell is created based on shell thickness. If no shell section is provided, a thickness of 1 is applied.

![A rectangular wall with 20 elements along the local x-axis and four along the local y-axis](../../FE-Commands/media/13.4.png)
**Figure 13.4** Wall coordinate ranges and element counts in the local axes

##### Example

```
*Material, Type=IsoElasticity, Name=steel
 2E6, 0.2

*Section, Type=Shell, Name=beam
 steel, 0.1

*ParametricModel, Type=Wall, Name=beam
 Auto, Auto, S4, beam
 0,  0,  0, 1, 0, 0, 0, 1, 0
 0, 20, 20
 0, 4, 4
```



## 13.5 *ParametricModel, Type=RectangularTank

Generates a rectangular tank mesh using shell elements with an open top surface.


```
*ParametricModel, Type=RectangularTank[, Generate], Name=name
 startNodeId, startElementId, elementType[, wallSection, bottomSection]
 x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}
 y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}
 z1, z2, ..., z{n+1}, nz1, nz2, ..., nz{n}
```

##### First data line
!!! note ""
    - __startNodeId, startElementId:__ Starting node and element numbers. Use "Auto" for automatic calculation.
    - __elementType:__ Type of element to apply, such as S4F for rectangular shell elements.
    - __wallSection, bottomSection:__ Sections for the wall and bottom surfaces (optional; if omitted, no section is applied to the elements).

##### Second, third, and fourth data lines
!!! note ""
    - __x1, x2, ..., x{n+1}, nx1, nx2, ..., nx{n}:__ x range and number of elements.
    - __y1, y2, ..., y{n+1}, ny1, ny2, ..., ny{n}:__ y range and number of elements.
    - __z1, z2, ..., z{n+1}, nz1, nz2, ..., nz{n}:__ z range and number of elements.

This command generates entities such as nsets, elsets, and surfaces in addition to nodes and elements.

- Nset: `name` (all nodes)
- Elset: `name` (all elements)
- Surface: `name` (all outer surfaces), `name-NX` (surface where X=xmin), `name-PX` (surface where X=xmax), `name-NY` (surface where Y=ymin), `name-PY` (surface where Y=ymax), `name-Bottom` (surface where Z=zmin)


![](../../FE-Commands/media/13.5.png)
**Figure 13.5** RectangularTank mesh generation

##### Example

```
*Material,Type=IsoElasticity,Name=mat
 30E9, 0.18, 0, 2000.    # E, nu, alpha, density

*Section, Type=Shell, Name=shell
 mat, 0.01     # h

*ParametricModel, Type=RectangularTank, Name=Cant
 1, 1, S4F, shell, shell
 0, 20, 10
 0, 4, 4
 0, 2, 2


*ParametricModel, Type=RectangularTank, Name=CantX
 Auto, Auto, S4F      # Generate elements without section
 0, 20, 10
 0, 4, 4
 0, 2, 2

*Distribution, Type=Section  # Assign the section before analysis
 CantX, shell
```


## 13.6 *ParametricModel, Type=CylindericalTank

Creates a cylindrical tank mesh with an open top using shell elements.

```
*ParametricModel, Type=CylindericalTank[, Generate], Name=name
 startNodeId, startElementId, elementType[, wallSection, bottomSection]
 x0, y0, z0, R, nseg
 h1, h2, ..., h{n}, nh1, nh2, ... nh{n}
```

##### First data line
!!! note ""
	- __startNodeId, startElementId__: Starting node and element IDs. Use "Auto" for automatic calculation.
	- __elementType__: Type of the element to apply, such as rectangular shell elements like S4F.
	- __wallSection, bottomSection__: Sections for the wall and bottom (optional; if omitted, no section is applied to the elements).

##### Second data line
!!! note ""
	- __x0, y0, z0__: Origin coordinates.
	- __R__: Radius in the xy-plane.
	- __nseg__: Number of segments along a quarter of the outer circle (optional, default 4).

##### Third data line
!!! note ""
	- __h1, h2, ... h{n}, nh1, nh2, ..., nh__: Heights in the z-direction and the number of elements along each height.

In addition to nodes and elements, the command generates other entities like nsets, elsets, and surfaces:

- Nset : name (all nodes)
- Elset : name (all elements)
- Surface : name (all outer surfaces), name-Bottom(bottom surface), name-Side(side surface)

![An open cylindrical tank showing the shell meshes on its floor and wall](../../FE-Commands/media/13.6.png)
**Figure 13.6** Wall and bottom shell sections of a CylindericalTank

##### Example

```
*Material, Type=IsoElasticity, Name=Tank
 2.0776E+10, 0.17, 0, 2300   # E(MPa), nu, alpha, density

*Section, Type=Shell, Name=Tank
 Tank, 1.2

*ParametricModel, Type=CylindericalTank, Name=Tank
 auto, auto, S4F, Tank, Tank
 0,0,0,18.3,4  # x0, y0, z0, R, nseg
 12.2,1.8,5,2  # h1,...,nh1,...
```

## 13.7 *ParametricModel, Type=CurveExtrusion { #curve-extrusion }

Generate a shell-element mesh by extruding a 2D cross-section curve along a spline path.

```
*ParametricModel, Type=CurveExtrusion[, Generate], Name=name
 spline, nseg, startNodeId, startElementId, elementType[, section]
 x1,y1
 x2,y2
 ...
```

##### First data line
!!! note ""
	- __spline:__ Reference spline curve used as the extrusion path
	- __nseg:__ Number of elements to generate along the extrusion direction; at least 3 for a closed spline
	- __startNodeId, startElementId:__ Starting node and element IDs. If set to Auto, they are assigned automatically
	- __elementType:__ Element type to be used, e.g., S4F (4-node quadrilateral shell element)
	- __section:__ Optional. Section assigned to the generated elements (no assignment if omitted)

##### Second data line and subsequent data lines
!!! note ""
	- __xi, yi:__ Coordinates of the 2D cross-section

The input 2D cross-section points (xi, yi) are connected in order to form the section geometry. This section is then swept along the spline path, generating an S4/S4F shell mesh. The section and the path can each be open or closed.

- Closed section: write the last section point with the same coordinates as the first. The last point makes no new node; the last side joins the first point, so the mesh is a tube along the path.
- Closed path: write the last spline point with the same coordinates as the first ([*Geometry, Type=Spline](10-Geometry.html#geometry-spline)). The path is a loop, so no section is made at its end and the elements of the last segment join the first section. nseg must be at least 3.
- Closing both gives a ring-shaped tube, continuous around the section and along the path.

![Quadrilateral shells connecting successive tunnel profiles along a spline](../../FE-Commands/media/13.7.png)
**Figure 13.7** CurveExtrusion mesh formed by sweeping a closed tunnel section along an open spline

**Table 13.1** Nodes and elements of a CurveExtrusion for open and closed sections and paths ($n$: number of section points given)

| Section | Path | Nodes | Elements |
|---|---|---|---|
| Open | Open | $n(\text{nseg}+1)$ | $(n-1)\,\text{nseg}$ |
| Closed | Open | $(n-1)(\text{nseg}+1)$ | $(n-1)\,\text{nseg}$ |
| Open | Closed | $n\,\text{nseg}$ | $(n-1)\,\text{nseg}$ |
| Closed | Closed | $(n-1)\,\text{nseg}$ | $(n-1)\,\text{nseg}$ |

Each section point (xi, yi) is transformed into a 3D location using a local coordinate system defined at each point along the spline. The local basis is constructed as follows: the tangent vector of the spline defines ex; ey is computed from the cross product of ex and a predefined up vector; and ez = ex × ey, completing an orthogonal triad. The (ey, ez) plane becomes the placement plane for the 2D cross-section.

The default up vector is (0, 0, 1). However, when the tangent ex becomes nearly parallel to the global z-axis—causing the cross product to approach zero—the up vector is automatically switched to (0, 1, 0) to avoid singularities and maintain a stable section coordinate frame.


##### Example

```
*Geometry, Type=Spline, Name=tunnelLine
  0,   0,  0
 10,   2,  1
 20,   3,  2
 30,   5,  3
 40,   4,  2
 50,   1,  1
 60,   0,  0

*Material, Type=IsoElasticity, Name=mat
 20E9

*Section, Type=Shell, Name=wall
 mat, 0.3

*ParametricModel, Type=CurveExtrusion, Name=testTunnel
 tunnelLine, 100, Auto, Auto, S4F, wall
-4.800, 0.000
-4.900, 1.000
-5.000, 2.000
-5.000, 3.000
-5.000, 4.000
-4.924, 4.868
-4.698, 5.710
-4.330, 6.500
-3.830, 7.214
-3.213, 7.826
-2.500, 8.320
-1.710, 8.689
-0.868, 8.915
 0.000, 9.000
 0.868, 8.915
 1.710, 8.689
 2.500, 8.320
 3.213, 7.826
 3.830, 7.214
 4.330, 6.500
 4.698, 5.710
 4.924, 4.868
 5.000, 4.000
 5.000, 3.000
 5.000, 2.000
 4.900, 1.000
 4.800, 0.000
 4.000,-0.100
 3.000,-0.200
 2.000,-0.300
 1.000,-0.400
 0.000,-0.500
-1.000,-0.400
-2.000,-0.300
-3.000,-0.200
-4.000,-0.100
-4.800, 0.000
```


Define the exterior of a layered soil domain with a [FarField constraint](5-Constraint.html#farfield).
