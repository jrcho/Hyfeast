# 2. Node

Node commands are related to defining nodes or nsets.

- `*Node`: Define nodes
- `*Ngen`: Generate nodes in a line pattern
- `*Nset`: Define a nset
- `*Nfill`: Generate nodes by filling a space
- `*Ncopy`: Copy nodes
- `*Nprop` : Define nodal properties

Nodes are assigned a unique integer identifier of 1 or greater (node ID) for later use. A nset is a collection of nodes that are assigned a unique name as a string.

## 2.1 *Node

Defines nodes.

```
*Node [, Nset=Nset, Offset=nodeIdOffset, Ref=ucs]
  id, x, y, z
  ...
```

##### Keyword line
!!! note ""
    - **Nset=Nset:** Optional nset in which the created nodes will be included. If a predefined nset does not exist, a new nset is created.
    - **Offset=nodeIdOffset:** Node ID offset (optional; default: 0).
    - **Ref=ucs:** Reference coordinate system for nodal coordinates. Give a name defined by `*CoordinateSystem, Type=User` (optional; default: the global coordinate system).

##### First data line and subsequent data lines
!!! note ""
    - **id, x, y, z:** Node ID (required), followed by coordinates (optional; default: 0, 0, 0) [L]. The node ID plus the offset must be within 1–2147483647.

You can use the optional `Nset` parameter to specify the nset in which the nodes created on the data line will be included. If there is no predefined nset from the keyword line, a new nset will be created. An error occurs if you attempt to redefine an existing node.

##### Example

```
*Node   # Creates node 1. It does not belong to any node set.
  1, 1,0.0

*Node, Nset=WEB  # Creates nodes 1001 and 1002, and assigns them to the node set WEB.
 1001, 10., 0., 0.
 1002, 10., 0., 10.

*Node
 1001, 20., 0., 0.    # Error: Node 1001 already exists.

*CoordinateSystem, Type=User, Name=ucs
 1,0,0
 0,1,0
 10,10,0

*Node, Offset=10000, Ref=ucs
 1, 10,5,0    # 10001 and coordinate values on ucs
 2, 11,4,1    # 10002 and coordinate values on ucs
```


## 2.2 *Nset

Defines a nset.

```{.no-highlight}
*Nset, [Type=type,] Name=name
  ...
```

##### Keyword line
!!! note ""
    - **Type=type:** Defines how nodes are assigned to the nset. If omitted, the default: SELECT.
      * **Select:** Manually select nodes to assign to the nset.
      * **Element:** Assign connected nodes of specified elements or elsets.
      * **Surface:** Assign nodes that form a specified surface.
      * **Box:** Select nodes within the boundaries xmin < X < xmax, ymin < Y < ymax, zmin < Z < zmax.
    - **Name=name:** Name of the nset (required).

The `*Nset` command assigns already defined nodes to a nset specified by `name`. If no nset with the specified name exists, a new nset is created. The `type` specifies how nodes are selected.

If no data line is provided, and the nset already exists, no action is taken. Otherwise, an empty nset is defined.

A `*Nset` that follows a `*Step` can only define a new nset. Giving an existing name causes an error.

### 2.2.1 *Nset, Type=Select

Select nodes, nsets, or node patterns to assign to the specified nset or remove nodes from it.

```
*Nset, [Type=Select,] Name=name
  source, ...
  ...
```

##### First data line and subsequent data lines
!!! note ""
    - **source:** Node IDs, nsets, or node patterns to be added to the nset. Node patterns use the format `start:end:spacing`, with the spacing omitted if it is 1. Prefix with `-` to remove nodes from the set.

##### Example

```
*Nset, Name=A
 1, 10, up, 20:30:2, 101:105   # 1, 10, "up", 20, 22, ..., 30, 101, 102, ..., 105 are assigned to "A".
 slab                          # All nodes in "slab" are assigned to "A".

*Nset, Type=Select, Name=B
 A, -2, B, -C   # Remove node 2 from set A, add nodes from set B, remove nodes from set C.
 -1:5:2, 9:11   # Node patterns support removal, e.g., remove nodes 1, 3, 5.
```


### 2.2.2 *Nset, Type=Element

Assign nodes connected to specified elements or elsets to a nset.

```
*Nset, Type=Element, Name=name
  target, ...
  ...
```

##### First data line and subsequent data lines
!!! note ""
    - **target:** Element IDs, elsets, or element number patterns. Patterns use the format `start:end:spacing`, with the spacing omitted if it is 1.

The command assigns the nodes connected to the elements specified by the data line to the nset. If the nset already exists, nodes are added to it.

##### Example

```
*Nset, Type=Element, Name=Connected
 1, slab, 1:100:2
```

### 2.2.3 *Nset, Type=Surface

Assign nodes that form a surface to a nset.

```
*Nset, Type=Surface, Name=name
  target, ...
  ...
```

##### First data line and subsequent data lines
!!! note ""
    - **target:** Name of the surface.

The command assigns the nodes that form the surface specified in the data line to the nset. If the nset already exists, nodes are added to it.

##### Example

```
*Nset, Type=Surface, Name=Connected
 upstream, bottom
```

### 2.2.4 *Nset, Type=Box

Select nodes within the boundaries xmin < X < xmax, ymin < Y < ymax, zmin < Z < zmax to assign to a nset.

```
*Nset, Type=Box, Name=name
  [X=xmin,xmax | X=val],[Y=ymin,ymax | Y=val],[Z=zmin,zmax | Z=val], [Nset|Elset|SURFACE=target]
  ...
```

##### First data line and subsequent data lines
!!! note ""
    - **X=xmin,xmax | X=val:** X direction boundaries for the box [L]. If two values (xmin,xmax) are given, the range is defined explicitly. If a single value (X=val) is given, it is internally expanded to [val−tiny, val+tiny] with tiny = 1.0E-10.
    - **Y=ymin,ymax | Y=val:** Y direction boundaries for the box [L]. In the case of a single value, it is treated in the same way as X.
    - **Z=zmin,zmax | Z=val:** Z direction boundaries for the box [L]. In the case of a single value, it is treated in the same way as X.
    - **Nset|Elset|SURFACE=target:** Specify the target to search within (optional). If not provided, the entire model is searched. Nset searches within a nset, Elset within elements, SURFACE within surfaces.


##### Example

```
*Nset, Type=Box, Name=BoxSet
 X=0.1, 100, Y=10., 20.

*Nset, Type=Box, Name=BoxSet2
 Y=10., 20., Nset=Slab
 X=0.1, 100, Elset=El
 Z=-0.1, 0.1, Surface=Top
 X=0, Y=-150
```

## 2.3 *Ngen

Generate intermediate nodes on a line between two end nodes.

```
*Ngen, Nset=nset
  n1, n2, increment, ratio
  ...
```

##### Keyword line
!!! note ""
    - **nset:** Optional nset for the end nodes and generated nodes. If not provided, a new nset is created.

##### First data line and subsequent data lines
!!! note ""
    - **n1, n2, increment:** Nodes are generated in increments between n1 and n2 (required). n1 and n2 must be predefined.
    - **ratio:** The ratio of the length of the last segment to the first segment. If the ratio is 1, nodes are generated with equal spacing (optional; default: 1).

If a node to be generated already exists, an error occurs unless the generated node has the same coordinates as the existing one.

Generated intermediate nodes do not interpolate or copy `*Nprop` nodal properties. Specify a separate `*Nprop` or `*Distribution, Type=ShellThickness` (projection) when needed.

If the ratio is not specified, nodes are generated with equal spacing. When the ratio is specified, intermediate nodes are generated to have segment lengths according to the following formulas.

$$
L_k = [ \frac{ r-1}{n-1} k + 1 ] L_0, ~~~~ {\rm where,~~~ }  L_0 = \frac{2}{n(r+1)}L, ~~ k=0,1,...,n-1
$$

Thus, expressed in terms of coordinate values:

$$
x_k = x_0 + l_k s_x , ~~y_k = y_0 + l_k s_y ~~, z_k = z_0 +  l_k  s_z
$$

where

$$
l_k = \frac{r-1} {n-1} \frac{k(k-1)} {2} + k
$$

$$
s_x = \frac{2}{n(r+1)} (x_n - x_0 )  ~~ s_y = \frac{2}{n(r+1)} (y_n - y_0 ) ~~ s_z = \frac{2}{n(r+1)} (z_n - z_0 )
$$

##### Example

```
*Ngen, Nset=left
 1, 10, 1
101, 110, 1
 20, 25, 1, 0.5  # The distance between nodes 24 and 25 is 0.5 times the distance between nodes 20 and 21.
```

## 2.4 *Nfill

Generate nodes between two nsets.

```
*Nfill, Nset=nset
  nset1, nset2, increment, ratio
  ...
```

##### Keyword line
!!! note ""
    - **Nset=nset:** Optional nset that will include nodes from both ends and generated nodes. If not provided, a new nset is created.

##### First data line and subsequent data lines
!!! note ""
    - **nset1, nset2, increment:** Generate nodes at intervals between nsets nset1 and nset2 (required). The number of nodes in nset1 and nset2 must be the same, and the nodes of the two sets correspond in node number order.
    - **ratio:** The ratio of the length of the last segment to the first segment. If the ratio is 1, nodes are generated with equal spacing (optional; default: 1).

Generated nodes do not interpolate or copy `*Nprop` nodal properties. Specify a separate `*Nprop` when needed.

##### Example

```
*Nset, Name=left
 1:10

*Nset, Name=right
 1001:1010

*Nfill, Nset=LoadingSurface1
 left, right, 10
```

## 2.5 *Ncopy

Copy nodes to create new ones.

```
*Ncopy, Nset=nset[, Multiple=multiple]
  source_nset, increment, dx, dy, dz
  ...
```

##### Keyword line
!!! note ""
    - **Nset=nset:** Optional nset for the newly created nodes. The nodes of `source_nset` are not included. If no predefined nset exists, a new one is created.
    - **MULTIPLE=multiple:** Number of times the `*Ncopy` is repeated (optional; default: 1).

##### First data line and subsequent data lines
!!! note ""
    - **source_nset, increment, dx, dy, dz:** Copy nodes from `source_nset` with updated coordinates (dx, dy, dz) and incremented node IDs, which must be within 1–2147483647. The default values for dx, dy, and dz are 0 and their units are [L].

Only the node coordinates are copied; `*Nprop` nodal properties are not. Specify a separate `*Nprop` when the copied nodes need the same properties. Note that this differs from the hfStudio GUI Copy Node, which does copy the properties.

##### Example

```
*Node
 1, 0., 0., 0.
 4, 1., 0., 0.

*Ngen, Nset=left
 1, 4, 1  # left = 1, 2, 3, 4

*Ncopy, Nset=all, MULTIPLE=2
 left, 100, 0., 1., 0.  # all = nodes 101, 102, 103, 104, 201, 202, 203, 204 are created.
```


## 2.6 *Nprop

Assign or remove nodal properties.

```
*Nprop, Type=type[, Remove]
  ...
```

##### Keyword line
!!! note ""
	- __Type=type:__ Property type
		* __ShellThickness:__ Assigns or removes nodal thicknesses for shell elements (S3, S3F, S4, S4F)
		* __ShellDirector:__ Assigns or removes nodal director vectors for shell elements (S3, S4)
	- __Remove:__ Optional. When given, each data line lists only targets and the nodal property of the target nodes is removed.

Common rules:

- `*Nprop` blocks may appear multiple times and are applied in reading order. When the same node is assigned more than once, the later value wins.
- Removal must be expressed with `Remove` on the keyword line. Omitting the value on a data line is an error, not a removal.
- To derive thicknesses from a projection plane, use `*Distribution, Type=ShellThickness` (see [16.3.9](16-Modelling.html#1639-distribution-typeshellthickness)).

### 2.6.1 *Nprop, Type=ShellThickness

Assign or remove nodal thicknesses for shell elements (S3, S3F, S4, S4F).

```
*Nprop, Type=ShellThickness
 target1,target2,..., h
 ...

*Nprop, Type=ShellThickness, Remove
 target1,target2,...
 ...
```

##### Data lines
!!! note ""
	- __target1,target2,...:__ Node numbers, node number patterns, node sets, or surfaces to which the nodal thickness is applied (required). A node number pattern is in the form of `start:end:spacing`, where spacing can be omitted if it is 1. If a surface is specified, the nodes within the surface are the targets.
	- __h:__ Node thickness (required unless `Remove` is given) [L]. Must be zero or greater; negative values are errors.

The thickness of shell elements is determined by the shell section and, when enabled, nodal thickness. `*Nprop, Type=ShellThickness` is used only by shell sections whose keyword line has `Thickness=Nodal` or omits `Thickness` because `Nodal` is the default. For a section with `Thickness=Uniform`, nodal thickness is ignored and the section data-line thickness is used.

If the section has an `NSLayer`, nodal thickness applies only to the structural shell stack. The `NSLayer` thickness is not scaled by nodal thickness; it keeps the section data-line thickness and is attached outside the structural stack on the top side. It does not move node coordinates, the shell reference surface, or the structural bottom/top surface positions.

##### Example

```
*Nprop, Type=ShellThickness
 1, 0.4
 slab, 0.7
 1:200:5, wall, 0.5

*Nprop, Type=ShellThickness, Remove
 2:10
```

### 2.6.2 *Nprop, Type=ShellDirector

Assign or remove nodal director vectors for shell elements (S3, S4).

```
*Nprop, Type=ShellDirector
 target1,target2,..., vx, vy, vz
 ...

*Nprop, Type=ShellDirector, Remove
 target1,target2,...
 ...
```

##### Data lines
!!! note ""
	- __target1,target2,...:__ Node numbers, node number patterns, node sets, or surfaces to which the director vector is applied (required). A node number pattern is in the form of `start:end:spacing`, where spacing can be omitted if it is 1. If a surface is specified, the nodes within the surface are the targets.
	- __vx, vy, vz:__ Components of the shell nodal director vector (required unless `Remove` is given). Interpreted as the last three tokens of the data line. Internally normalized to a unit vector. A zero vector is an error.

`*Nprop, Type=ShellDirector` defines the nodal director vectors for shell elements S3 and S4. If nodal directors are defined using this command, automatically computed directors from connected shell elements are ignored.

##### Example

```
*Nprop, Type=ShellDirector
 1, 1., 1., 0.
 slab, 4, 1, 2.

*Nprop, Type=ShellDirector, Remove
 slab
```

