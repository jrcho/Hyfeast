# 9. *Surface { #9-surface }

The surface command is specified using `*Surface` which is an assembly of elements' faces. Surface is used to define load, constraint, etc. Each surface must have a unique name, and duplicate names are not allowed.

In v1.0.0, only `Type=Element` is supported. The `Type` option is included in the syntax so the command can be extended later to other surface definition methods.

## 9.1 *Surface, Type=Element

Define surface by element face

```
*Surface, Type=Element, Name=name
 faceId@target, surface, ...
 ...
```

##### Keyword line
!!! note ""
    - __Type=Element:__ Surface type. Only element-boundary surfaces are supported in v1.0.0.
    - __Name=name:__ Name of surface


##### First data line and subsequent data lines
!!! note ""
    - __faceId:__ Number specifying the face of the element (required). Defined based on the element type, with an index starting from 1.
    - __target:__ Target element number, elset, or element pattern (required). The element number pattern is in the form `start:end:spacing`, and `spacing` can be omitted if it is 1.
    - __surface:__ Surface to be added (all faces that make up the surface will be added).

Defines a surface composed of the faces of elements. The element face is selected and specified as shown in the diagram below.


![](../../FE-Commands/media/9.2-1.png)
**Fig. 9.2-1.** Face of elements


__Note__

When composing a surface with shell elements, the surface is defined based on the nodes that define the shell. That is, even if the shell has thickness, the front and back faces exist in the same location except for their orientation. Since surfaces are the reference for applying loads and boundary conditions, extra caution is needed.


##### Example

```
*Surface, Type=Element, Name=slab
 5@11981:12000

*Surface, Type=Element, Name=L1
 1@upperface, 2@100, 2@200, 1@100:200:10, slab
```

