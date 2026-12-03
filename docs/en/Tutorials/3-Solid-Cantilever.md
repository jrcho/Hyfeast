# 3 Solid Cantilever { #solid-cantilever }

The cantilever from the [previous tutorial](2-Beam-Cantilever.html) is analyzed again with solid elements. A beam element treats the section by beam theory, so its results come out as section forces and deflections; a solid element models the member geometry as it is, so the internal stress distribution can be seen directly.

- Input file: `Examples/Tutorials/3-Solid-Cantilever/tutorial-solid-cantilever.inp`

The model is a 2.4×0.30×0.60 m block. The load is a 60 kPa pressure on the top face; with the 0.30 m width this is 18 kN/m per unit length — the same total load as the [previous tutorial](2-Beam-Cantilever.html).

## 3.1 Read the input file { #read }

The material definition is the same as before; the section and the way the model is built are different.

```inp
*Section, Type=Solid, Name=ConcreteSolid
 Concrete, 1
```

Defines the section for the solid elements, referring to the material `Concrete`.

```inp
*ParametricModel, Type=Block3D, Name=Cantilever
 Auto, Auto, C3D8, ConcreteSolid
 0.0, 2.4, 8
 0.0, 0.30, 2
 0.0, 0.60, 4
```

Instead of listing nodes and elements one by one, only the block extents and division counts are given and the mesh is generated automatically: 8 divisions in X, 2 in Y, and 4 in Z produce 64 eight-node solid elements `C3D8`. Face names (`Cantilever-NX`, `Cantilever-PZ`, and so on) are created along the way, so supports and loads can be assigned per face directly.

```inp
*Constraint, Type=Support, Name=FixedEnd
 Cantilever-NX, X|Y|Z
```

Fixes every node on the -X face (the fixed end). Solid nodes have no rotational degrees of freedom, so only translations are specified.

```inp
*Load, Type=SurfaceDistributed, Name=DeckPressure
 Cantilever-PZ, Pressure, 60000
```

Applies a pressure of 60000 N/m² on the +Z (top) face.

The analysis step block has the same form as the [previous tutorial](2-Beam-Cantilever.html), with displacements (D) and stresses (S) kept in `*Output`.

## 3.2 Run the analysis { #run }

Running works the same as in the [previous tutorial](2-Beam-Cantilever.html). Copy `Examples/Tutorials/3-Solid-Cantilever/tutorial-solid-cantilever.inp` from the installation folder to your working folder `D:\Work`. From the command line:

```bat
cd /d D:\Work
hfAnalyzer tutorial-solid-cantilever.inp
```

The result file `tutorial-solid-cantilever.hdb` and the text output `tutorial-solid-cantilever.prn` are created in the working folder. If you analyzed from the command line, open the result file with **File > Open** in hfStudio.

## 3.3 Check the results { #post }

In postprocessing mode, move to the last frame of step `Service` and turn on the following.

1. Turn on **Results > Contour**, choose `S` and `Mises` (`S.Mises`) under Scalar in the Field area of the Commands panel, and press **Apply Field**.
2. Turn on **Results > Deformed**.
3. Turn on **Bar** in the panel.
4. Turn on the Constraint and Load items in the Model Tree to show the fixed-face and pressure-load symbols as in the figure.

![von Mises stress of the solid cantilever](../../Tutorials/media/solid-cantilever-mises.png)
**Figure T.3.1** von Mises stress of the solid cantilever

The stress concentration near the top and bottom of the fixed end is visible inside the member (about 2.3 MPa at most). The maximum deflection is about 0.44 mm, roughly 4% away from the beam-element result of 0.46 mm — a normal difference coming from the element formulations and how the fixed end is restrained.

Choose the model to match the purpose: beam elements deliver the section forces and deflections needed for member design quickly, while solid elements show local stress distributions and concentrations.

In the next tutorial, [4 Automation](4-Automation.html), these review scenes are built with commands and repeated with scripts.
