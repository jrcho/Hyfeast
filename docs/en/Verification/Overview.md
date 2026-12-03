# Verification

Verification is a collection of small problems that check whether Hyfeast's elements, materials, loads, constraints, and analysis features solve the governing equations correctly. Comparisons with tests or field measurements are covered in [Case Studies](../Case-Studies/Overview.html).

Each section compares the analysis results with one or more of the following references.

**Table V.0.1** Reference types used in verification

| Reference | Meaning |
| --- | --- |
| Analytical solution | Closed-form solutions such as theoretical formulas, hand calculations, and series solutions |
| Published solution | Numerical results given in papers, textbooks, or standard benchmarks |
| Other program | Results from another analysis program |
| Model comparison | The same problem solved with different elements, load inputs, or analysis methods and compared with each other |
| Results only | Analysis results or behavior shown without separate reference values |

## Input Files and Execution { #input-files }

The inputs listed under Input File in each section are in the folder under `Examples/` in the installation folder whose name starts with the section number. The folder name is given at the top of each page. An input may read other inputs or data files in the same folder, so copy the whole folder to a working folder before running it.

```bat
xcopy /E /I "D:\Apps\Hyfeast-v1.0.0\Examples\V.1 Beam Element" "D:\Work\V.1 Beam Element"
cd /d "D:\Work\V.1 Beam Element"
hfAnalyzer E1.inp
```

Check the tabulated values in the PRN and CSV files written by `*Print` and `*History` in the input, or in the log. Stored reference results are in `Result/` in the same folder (`RESULT/` for [V.12](V.12-Rebar-and-Tendon-Modeling.html) and `result/` for [V.16](V.16-ModelUpdating-and-ShapeEstimation-Steps.html)). See [Running hfAnalyzer](../hfAnalyzer/3.1-Running.html) for the command window setup and options, and [Files and Results](../hfAnalyzer/3.2-Files-and-Results.html) for the output files.

## Reference by Section

**Table V.0.2** Comparison targets by verification section

| Section | Reference |
| --- | --- |
| [V.1 Beam Element](V.1-Beam-Element.html) | [V.1.1](V.1-Beam-Element.html#v11-cantilever), [V.1.5](V.1-Beam-Element.html#v15-effect-of-mass-formulation-on-beam-natural-frequencies) analytical solution · [V.1.2](V.1-Beam-Element.html#v12-linedistributed-hydrostaticpressure), [V.1.6](V.1-Beam-Element.html#v16-offset-of-beam) model comparison · [V.1.3](V.1-Beam-Element.html#v13-portal-frame), [V.1.4](V.1-Beam-Element.html#v14-space-frame) results only |
| [V.2 Material Nonlinear Beam Element](V.2-Material-Nonlinear-Beam-Element.html) | [V.2.1](V.2-Material-Nonlinear-Beam-Element.html#v21-uniaxial-concrete-material-model), [V.2.4](V.2-Material-Nonlinear-Beam-Element.html#v24-nonlinear-analysis-of-steel-cantilever-elasto-plastic-material) results only · [V.2.2](V.2-Material-Nonlinear-Beam-Element.html#v22-cyclic-loaded-bar-with-material-softening) published solution (Taucer et al.) · [V.2.3](V.2-Material-Nonlinear-Beam-Element.html#v23-nonlinear-analysis-of-steel-cantilever-elasto-perfect-plastic-material) analytical solution |
| [V.3 Solid Element and In-Plane Behavior of Shell Element](V.3-Solid-Element-and-In-Plane-Behavior-of-Shell-Element.html) | Analytical solution |
| [V.4 Shell Element](V.4-Shell-Element.html) | [V.4.1](V.4-Shell-Element.html#v41-simply-supported-plate) other program (ABAQUS, MIDAS), model comparison for NSLayer · [V.4.2](V.4-Shell-Element.html#v42-effect-of-5-dof-shell) other program (ABAQUS) · [V.4.3](V.4-Shell-Element.html#v43-scordelis-lo-roof-and-pinched-cylinder) published solution (Scordelis-Lo roof, pinched cylinder) |
| [V.5 Material Nonlinear Solid and Shell Element](V.5-Material-Nonlinear-Solid-and-Shell-Element.html) | Analytical solution |
| [V.6 Dynamic Analysis using Spring and Mass Elements](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html) | [V.6.1](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v61-sdf-system) results only · [V.6.2](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v62-total-and-relative-motion-in-earthquake), [V.6.4](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v64-five-story-building) model comparison · [V.6.3](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v63-dynamic-analysis-of-mdf-system) published solution (Chopra) · [V.6.5](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v65-initial-velocity) analytical solution · [V.6.6](V.6-Dynamic-Analysis-using-Spring-and-Mass-Elements.html#v66-earthspring-with-rigid-arm) static analytical solution, dynamic RK4 reference solution |
| [V.7 Acoustic Solid Element and HydroStaticPressure Loads](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html) | [V.7.1](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v71-impulsive-natural-frequencies-in-a-rigid-rectangular-tank), [V.7.2](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v72-sloshing-natural-frequencies-in-a-rigid-rectangular-tank) analytical solution · [V.7.3](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v73-rectangular-liquid-storage-tank-analysis), [V.7.4](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v74-cylindrical-liquid-storage-tank-analysis) analytical and published solutions (Housner, Veletsos) · [V.7.5](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v75-hydrostaticpressure-verification) model comparison · [V.7.6](V.7-Acoustic-Solid-Element-and-HydroStaticPressure-Loads.html#v76-hydrodynamic-pressure-on-a-rigid-dam-with-acousticfarfield) analytical solution (Chopra) |
| [V.8 Interface Modeling using Spring and Interface Elements](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html) | [V.8.1](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html#v81-spring-and-interface-element), [V.8.2](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html#v82-adhesive-joint), [V.8.4](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html#v84-beam-on-elastic-foundation)–[V.8.6](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html#v86-beam-on-gapped-spring) analytical solution · [V.8.3](V.8-Interface-Modeling-using-Spring-and-Interface-Elements.html#v83-nonlinear-analysis-of-composite-beam) published solution (Salari et al.) |
| [V.9 Truss and Cable Elements](V.9-Truss-and-Cable-Elements.html) | [V.9.1](V.9-Truss-and-Cable-Elements.html#v91-plane-truss) analytical solution (static), model comparison (natural frequencies) · [V.9.2](V.9-Truss-and-Cable-Elements.html#v92-user-defined-coordinate-in-support-and-displacement-concentric-load) model comparison, analytical solution (`solidResultOrient.inp`) · [V.9.3](V.9-Truss-and-Cable-Elements.html#v93-cable-element) other program (in-house cable-stayed bridge program) |
| [V.10 Simple Constraints](V.10-Simple-Constraints.html) | [V.10.1](V.10-Simple-Constraints.html#v101-simple-constraint-1), [V.10.2](V.10-Simple-Constraints.html#v102-simple-constraint-2) results only · [V.10.3](V.10-Simple-Constraints.html#v103-unrealistic-constraint) analytical solution · [V.10.4](V.10-Simple-Constraints.html#v104-constraint-of-space-frame) other program (SAP2000) · [V.10.5](V.10-Simple-Constraints.html#v105-nodetosurface-constraint) model comparison |
| [V.11 Advanced Constraints](V.11-Advanced-Constraints.html) | Model comparison |
| [V.12 Rebar and Tendon Modeling](V.12-Rebar-and-Tendon-Modeling.html) | Analytical solution |
| [V.13 Moving Load Analysis in Simply Supported Beam](V.13-Moving-Load-Analysis-in-Simply-Supported-Beam.html) | [V.13.1](V.13-Moving-Load-Analysis-in-Simply-Supported-Beam.html#v131-moving-load) analytical solution · [V.13.2](V.13-Moving-Load-Analysis-in-Simply-Supported-Beam.html#v132-moving-sdf-system) model comparison |
| [V.14 Stability of Rail Track](V.14-Stability-of-Rail-Track.html) | Published solution (Van, 1997) |
| [V.15 Time Dependent Materials](V.15-Time-Dependent-Materials.html) | Analytical solution (design code material models) |
| [V.16 ModelUpdating and ShapeEstimation Steps](V.16-ModelUpdating-and-ShapeEstimation-Steps.html) | Analytical solution (synthetic measurements from known properties) |
| [V.17 Seepage Element and Boundary Conditions](V.17-Seepage-Element-and-Boundary-Conditions.html) | Analytical solution, conservation checks |
| [V.18 Seepage Comparison with SEEP/W](V.18-Seepage-Comparison-with-SEEPW.html) | Other program (SEEP/W 2025.1), with the analytical solution (Theis) for [V.18.4](V.18-Seepage-Comparison-with-SEEPW.html#v184-axisymmetric-pumping-well) |
| [V.19 Concrete Damage Plasticity](V.19-Concrete-Damage-Plasticity.html) | Analytical relations (uniaxial material curves), model comparisons (pure shear, input modes, GFI mesh shape, monotonic and cyclic cantilever loading) |
