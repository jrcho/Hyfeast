# 1 Overview { #overview }

2D Modeling and Section Tools cover two kinds of work.

1. **Section tools** — sectional constant computation and nonlinear section analysis of beam sections of arbitrary shape
2. **2D finite element modeling** — preprocessing that builds 2D geometry and meshes to be used as input for hfAnalyzer/hfStudio models

**Table 1.1** Section tools and their roles

| Program | Role |
|---|---|
| **hf2DStudio** | GUI workspace for both kinds of work: geometry modeling, mesh generation, running section analyses, and result review (charts, contours) |
| **hfSectAnalyzer** | CLI solver for the **section tools** part: reads `.hf2d` input files and runs sectional constant computation and nonlinear section analysis |

## 1.1 Sectional constants of arbitrary sections { #section-constants }

- Computes sectional constants: area, second moments of area, centroid, torsional constant, shear areas, and so on.
- The torsional constant and shear areas are computed by finite element analysis of two-dimensional potential problems.
- Model the shape in hf2DStudio, generate the finite element mesh, then compute the constants.

![](../../2D-Section-Tools/media/Fig.1.png)
**Fig. 1.** Computation of Sectional Constants

## 1.2 Nonlinear section analysis of arbitrary sections { #nonlinear-section-analysis }

- Nonlinear section analysis is available for reinforced concrete, prestressed concrete, and FRP-strengthened beam and column sections, among others.
- Material models include linear elasticity, elasto-plasticity, and concrete. The failure envelopes of the elasto-plastic and concrete models can be given as predefined functions or as multilinear value tables.
- The analysis types are:

    - given axial force and moment, find the axial strain and curvature (NM analysis)
    - given axial force and curvature, find the axial strain and moment (NK analysis)
    - given axial strain and moment, find the axial force and curvature (EM analysis)
    - given axial strain and curvature, find the axial force and moment (EK analysis)

- These analyses can be chained, and pretension and posttension can be applied.

Fig. 2 illustrates an NK analysis that traces the moment–curvature curve while holding the axial force at zero. The PM diagram needed for section design is obtained by computing moment–curvature curves at several axial force levels and collecting the moments at failure (Fig. 3).

![](../../2D-Section-Tools/media/Fig.2.png)
**Fig. 2.** Nonlinear Sectional Analysis

![](../../2D-Section-Tools/media/Fig.3.png)
**Fig. 3.** Computation of PM Diagram

## 1.3 2D finite element modeling for hfAnalyzer { #2d-modeling }

The geometry and meshing features of hf2DStudio are not limited to sections. A 2D domain can be drawn and meshed, then exported to the clipboard and used as input for hfStudio/hfAnalyzer models.

1. Draw an arbitrary 2D region with curves, make faces, and generate triangular/quadrilateral meshes (TFI and Netgen, see [Mesh Generation](2.7-Mesh-Generation.html)).
2. Right-click the item in the Model Tree and copy the input text to the clipboard with an Export menu.
3. Paste it into hfStudio with **File > Import from Clipboard**, or directly into a `.inp` file.

**Table 1.2** Items available for extraction from a 2D model

| Model Tree right-click | Extracted content |
|---|---|
| Section > **Export Domain Mesh to Clipboard** | 2D domain mesh (`CPS3`/`CPS4` or `CPS6`/`CPS8` element input) |
| Section > **Export Section to Clipboard** | Beam section input (`*Section, TYPE=Beam`) for hfAnalyzer beam elements |
| Geometry > **Export Guide to Clipboard** | `*Geometry, TYPE=Guide` input |
| Geometry > **Export Curve Mesh to Clipboard** | 1D nodes and elements divided along curves |

The same extraction is available as remote-control commands (`export-domain-mesh`, `export-section`, `export-guide-geometry`, `export-curve-mesh`) — see [Operation and Analysis 2.6.9](hf2DStudio/2.6-Operation-and-Analysis.html#export-remote-control).

{: #where-to-go-next }

To repeat the workflow from geometry creation through mesh export, automate it with [hf2DStudio remote control](../Remote-Control/hf2DStudio/3.1-2D-Modeling-Automation.html).
