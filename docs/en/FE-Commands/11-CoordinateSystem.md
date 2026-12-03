# 11. *CoordinateSystem { #11-coordinate-system }

{: #coordinate-system }

{: #coordinate-system-coordinatesystem }

Coordinate systems are specified using `*CoordinateSystem`. Each system must have a unique name, and duplicate names are not allowed. Coordinate systems are broadly categorized into user-defined systems with an origin (`User`) and systems without an origin, such as `Orientation` and `Beam`. The `User` coordinate system is used, for example, to define nodal coordinate systems. The `Orientation` system is used to apply local coordinate systems for elements, materials, loads, and boundary conditions. The `Beam` coordinate system is used to define element coordinate systems for beam elements.


{: #111-coordinatesystem }

Define a coordinate system.


```
*CoordinateSystem, Type=type, Name=name
 ...
```

##### Keyword line
!!! note ""
    - __TYPE=type:__ Type of coordinate system
		* __User:__ User coordinate system with an origin
  		* __Orientation:__ Originless coordinate system used for defining materials, loads, and boundary conditions
  		* __Beam:__ ECS of beam elements
    - __Name=name:__ Name of the coordinate system



## 11.1 *CoordinateSystem, Type=User { #1111-coordinatesystem-typeuser }

Define user coordinate system with an origin

```
*CoordinateSystem, Type=User, Name=name
 axes1X,  axes1Y,  axes1Z
 axes2X,  axes2Y,  axes2Z
 originX, originY, originZ
```

##### First data line
!!! note ""
	- __axes1X,  axes1Y,  axes1Z:__ Direction vector of Axis 1 (X-axis) (required). It is converted into a unit vector.

##### Second data line
!!! note ""
	- __axes2X,  axes2Y,  axes2Z:__ Direction vector of Axis 2 (Y-axis) (required). Axis 3 is first computed from the given axes1 and axes2, then axes2 is recalculated and converted into a unit vector.

##### Third data line
!!! note ""
	- __originX, originY, originZ:__ Coordinate of origin [L].

##### Example

```
*CoordinateSystem, Type=User, Name=XZ1
 1, 0, 0
 0, 0, 1
 0, 1, 0
```

## 11.2 *CoordinateSystem, Type=Orientation { #1112-coordinatesystem-typeorientation }

Define originless coordinate system used for defining materials, loads, and boundary conditions

```
*CoordinateSystem, Type=Orientation, Name=name
 axes1X,  axes1Y,  axes1Z
 axes2X,  axes2Y,  axes2Z
```

##### First data line
!!! note ""
	- __axes1X,  axes1Y,  axes1Z:__ Direction vector of Axis 1 (X-axis) (required). It is converted into a unit vector.

##### Second data line
!!! note ""
	- __axes2X,  axes2Y,  axes2Z:__ Direction vector of Axis 2 (Y-axis) (required). Axis 3 is first computed from the given axes1 and axes2, then axes2 is recalculated and converted into a unit vector.

The coordinate system is defined as an orthogonal coordinate system based on the input coordinate system using the following equations.

$$
{\rm z} = {\rm x} \times {\rm y}, \quad
{\rm y} = {\rm z} \times {\rm x}
$$


##### Example

```
*CoordinateSystem, Type=Orientation, Name=INC30
  cos(30*pi/180), sin(30*pi/180), 0
  0,1,0
```

## 11.3 *CoordinateSystem, Type=Beam { #1113-coordinatesystem-typebeam }

Define ECS of beam elements

```
*CoordinateSystem, Type=Beam, Name=name
 angle, rx,ry,rz
```

##### First data line
!!! note ""
	- __angle:__ angle (unit: degree)(required)
	- __rx,ry,rz:__ reference vector.(optional)


##### Example

```
*CoordinateSystem, Type=Beam, Name=beamcs
 90, 10.,0,0

*Element, Type=B3D2H
 1,1,2, S=beam, CS=beamcs

*Distribution, Type=BeamCS
  slab, beamcs
```


