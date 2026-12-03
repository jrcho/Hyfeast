# 2 Beam Cantilever { #beam-cantilever }

This tutorial reads one of the smallest possible input files from top to bottom and verifies the analysis results against hand calculations. The goal is to learn what blocks an input file is made of.

- Input file: `Examples/Tutorials/2-Beam-Cantilever/tutorial-beam-cantilever.inp`

The model is a concrete cantilever fixed at one end, with an elastic section and no reinforcement.

**Table T.2.1** Geometry, materials and loading of the cantilever beam

| Item | Value |
|---|---|
| Length | 2.4 m |
| Section | Rectangle 300×600 mm |
| Material | Concrete, E = 30 GPa |
| Elements | 8 two-node beam elements `B3D2H` |
| Support | Left end (node 1) fully fixed |
| Load | Distributed load 18 kN/m, downward |

This input has no unit-system command. Units are kept consistent by writing every value in N and m (for example E = 30×10⁹ N/m²).

## 2.1 Read the input file { #read }

The input file is written in the order material → section → nodes → elements → node set → support → load → analysis step. Read it block by block.

```inp
*Material, Type=IsoElasticity, Name=Concrete
 30e9, 0.2, 0, 2500   # E, nu, alpha, density
```

Defines an isotropic elastic material: elastic modulus 30×10⁹ N/m², Poisson's ratio 0.2, thermal expansion 0, and density 2500 kg/m³, in that order.

```inp
*Section, Type=Beam, Name=RC300x600
*Cell, Type=Rectangle, Mat=Concrete
 0.30, 0.60, C=0, 0
```

Defines the beam section: a rectangle 0.30 m wide and 0.60 m high, using the material `Concrete` defined above.

```inp
*Node, NSet=AllNodes
 1, 0.0, 0.0, 0.0
 2, 0.3, 0.0, 0.0
 ...
 9, 2.4, 0.0, 0.0
```

Places nine nodes along the X axis at 0.3 m spacing.

```inp
*Element, Type=B3D2H, ELSet=Cantilever
 1, 1, 2, S=RC300x600
 ...
 8, 8, 9, S=RC300x600
```

Connects neighboring nodes with beam elements, eight in total. Each element gets the section `RC300x600`, and all of them are grouped into the element set `Cantilever`; the load and output blocks below use this name.

```inp
*NSet, Name=Tip
 9
```

Groups the free-end node 9 into the node set `Tip`, used below as `D@Tip` in `*Print`.

```inp
*Constraint, Type=Support, Name=FixedEnd
 1, X|Y|Z|RX|RY|RZ
```

Fixes all three translational and all three rotational degrees of freedom of node 1.

```inp
*Load, Type=LineDistributed, Name=DeckLoad
 Cantilever, GCS, 0, 0, -18000, 0, 0, 0
```

Defines a distributed load of -18000 N/m in the global (`GCS`) Z direction — 18 kN/m downward — on all `Cantilever` elements.

```inp
*Step, Type=Static, Name=Service
 Uniform, 1, 1
*Activate, Type=Element
 Cantilever
*Activate, Type=Constraint
 FixedEnd
*Activate, Type=Load
 DeckLoad
*Output
 D, FN, BSF
*Print, File=tutorial-beam-cantilever.prn
 D@Tip, FN@1, BSF@Cantilever
```

Defines the static analysis step. `Uniform, 1, 1` means one time increment of size 1, reaching analysis time 1. The elements, support, and load defined above act only in the step that turns them on with `*Activate`. `*Output` selects what goes into the result file (displacements D, nodal forces FN, beam section forces BSF), and `*Print` also writes the tip displacement (`D@Tip`), the fixed-end nodal forces (`FN@1`), and the member forces (`BSF@Cantilever`) to a text file.

## 2.2 Run the analysis { #run }

Copy `Examples/Tutorials/2-Beam-Cantilever/tutorial-beam-cantilever.inp` from the installation folder to your working folder `D:\Work`. To run in hfStudio, open the copy with **File > Import from File**, save it to the same working folder with **File > Save As**, then press **Analysis > Run Analysis**.

From the command line, open a [CLI shell](../hfAnalyzer/3.1-Running.html#open-cli-shell) and run the following.

```bat
cd /d D:\Work
hfAnalyzer tutorial-beam-cantilever.inp
```

The result file `tutorial-beam-cantilever.hdb` and the text output `tutorial-beam-cantilever.prn` are created in the working folder. If you analyzed from the command line, open `tutorial-beam-cantilever.hdb` with **File > Open** in hfStudio.

## 2.3 Check the results { #post }

In postprocessing mode, move to the last frame of step `Service` and turn on **Results > Deformed**. The free end should sag downward.

To show the support and load symbols as in the figure, turn on the Constraint and Load items in the Model Tree. The symbols are drawn at the node positions, so turn off the beam section display (**Display > Representation > Section View**); the beam is then drawn as a line and the symbols are not hidden. Node markers are turned on with **Display > Display Control > Display Node**.

![Deformed shape of the cantilever](../../Tutorials/media/beam-cantilever-deformed.png)
**Figure T.2.1** Deformed shape of the cantilever

Check the numbers in the last frame (LF=1) of `tutorial-beam-cantilever.prn`, side by side with the theory of a cantilever under distributed load.

**Table T.2.2** Computed and theoretical cantilever tip responses

| Item | Analysis | Theory |
|---|---|---|
| Tip deflection `D@Tip` (Z) | -0.4608 mm | $\delta = wL^4/8EI$ = 0.4608 mm |
| Fixed-end vertical reaction `FN@1` (Z) | 43.2 kN | $wL$ = 43.2 kN |
| Fixed-end moment `FN@1` (RY) | -51.84 kN·m | $wL^2/2$ = 51.84 kN·m |

`B3D2H` is a beam element that neglects shear deformation, so it matches beam theory to every digit shown.

In the next tutorial, [3 Solid Cantilever](3-Solid-Cantilever.html), the same beam is analyzed with solid elements to see how the two modeling approaches differ.
