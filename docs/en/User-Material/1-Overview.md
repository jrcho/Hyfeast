# 1 Overview { #overview }

A user material is a material model that you write yourself and build as a DLL (plugin) for Hyfeast analyses. In the input file it is defined with `*Material, Type=User`, and sections refer to it by name like any other material.

This section (Chapters 1-5) contains everything needed for user materials.

**Table 1.1** Chapters in the user material manual

| Chapter | Content |
|---|---|
| [1 Overview](1-Overview.html) | Structure, ways to write a plugin, development kit, workflow, scope |
| [2 Input](2-Input.html) | `*Material, Type=User` syntax and datalines |
| [3 Plugin Interface](3-Interface.html) | `hf_umat_v1` arguments, call rules, component order, passed values |
| [4 Building Plugins](4-Build.html) | Building C, Native Fortran and Abaqus UMAT plugins, troubleshooting |
| [5 Examples](5-Examples.html) | `Examples/UMAT` walkthrough and comparison with built-in materials |

## 1.1 Structure { #structure }

Hyfeast calls a single plugin function, `hf_umat_v1`. Its argument list, argument meaning and component order are those of the Abaqus/Standard `UMAT`. The function can be written in C or in Fortran.

```text
                 *Material, Type=User
                          |
                   Hyfeast (hfAnalyzer)
                          |
     hf_umat_v1(STRESS, STATEV, DDSDDE, ..., KINC)    <- UMAT argument list, C ABI
                          |
        +-----------------+------------------+
        |                                    |
     C plugin                        Native Fortran plugin
                                             |
                                  Abaqus UMAT connection
                                  (bridge + unchanged UMAT source)
```

There are three ways to make a plugin.

**Table 1.2** User material implementation options and build requirements

| Way | What you write | Build |
|---|---|---|
| C | The function `hf_umat_v1` | Visual Studio C++ (`cl`, recommended) or MinGW-w64 GCC (`gcc`) |
| Native Fortran | A subroutine `hf_umat_v1` exported with `bind(C)` | Intel Fortran (`build_umat.cmd native`) |
| Abaqus UMAT | Your existing `SUBROUTINE UMAT` source as is | Intel Fortran (`build_umat.cmd abaqus`); the kit bridge is added automatically |

The Abaqus UMAT connection is a form of Native Fortran. The kit bridge (`hfAbaqusUmatBridge.f90`) implements `hf_umat_v1`, converts the material name into the Abaqus form (`CHARACTER*80`) and calls the original `UMAT`. Hyfeast does not distinguish how a DLL was made.

## 1.2 Division of work { #roles }

**Table 1.3** Responsibilities of Hyfeast and the material plugin

| Hyfeast | Plugin |
|---|---|
| Converts between Hyfeast and Abaqus component order | Computes stress (`STRESS`), state variables (`STATEV`) and tangent (`DDSDDE`) |
| Stores stress, total strain, temperature and energies; keeps `STATEV` as a separate user block | Handles thermal strain (`DSTRAN` is the total strain increment) |
| Restarts from the converged state in every iteration and commits only accepted increments | Returns `PNEWDT < 1` to request a smaller increment |
| Iterates $\sigma_{33}=0$ and condenses the 33 component for shells | |
| Symmetrizes the tangent for `Unsymm=No` | |
| Rejects and reduces the increment when `PNEWDT < 1` | |

## 1.3 Development kit { #kit }

The headers, templates, bridge and build script needed to write plugins are at `Examples/UMAT/UserMaterial` inside the [installation folder](../index.html#distribution-folder). The paths below are relative to this kit folder.

**Table 1.4** Contents of the user material development kit

| Path | Content |
|---|---|
| `include/hfUserMaterialAPI.h` | C public header (`hf_umat_v1` prototype) |
| `fortran/hf_umat_template.f90` | Native Fortran template (declarations) |
| `abaqus/hfAbaqusUmatBridge.f90` | Abaqus UMAT bridge |
| `abaqus/ABA_PARAM.INC` | Default typing included by Abaqus UMATs |
| `build_umat.cmd` | Fortran plugin build script (`ifx`) |
| `examples/NativeElasticC/hfUmatElasticC.c` | C elastic material example |
| `examples/NativeElasticFortran/hfUmatElasticF.f90` | Native Fortran elastic material example |
| `examples/AbaqusElasticUMAT/umat_elastic.for` | Abaqus-style elastic UMAT example |
| `examples/AbaqusPlasticUMAT/umat_vonmises.for` | Abaqus-style von Mises plasticity UMAT example |

## 1.4 Workflow { #workflow }

1. Write the material model in C, Native Fortran or as an Abaqus UMAT ([Chapter 3](3-Interface.html)).
2. Build it as a DLL ([Chapter 4](4-Build.html)).
3. Give the DLL path and properties with `*Material, Type=User` in the input file ([Chapter 2](2-Input.html)).
4. Check the material-point response first with `*TestMaterial` ([17.3 *TestMaterial](../FE-Commands/17-Etc.html)).
5. Run the analysis and check the results ([Chapter 5](5-Examples.html)).

## 1.5 Scope { #scope }

**Table 1.5** Supported stress conditions and elements

| Condition | Elements | Note |
|---|---|---|
| 3D | C3D4, C3D6, C3D8, C3D8I | |
| Continuum shell | CS6, CS8 | Called in the 3D condition |
| Shell | S3, S3F, S4, S4F | Called in 3D; Hyfeast enforces $\sigma_{33}=0$ |
| Plane strain, axisymmetric | 2D solids such as CPE3, CPE4, CAX3, CAX4 | |
| Plane stress | 2D solids such as CPS3, CPS4 | The plugin enforces $\sigma_{33}=0$ |
| Not supported | Uniaxial materials of beams, trusses and springs, composite plates, interface elements | Error at input or during analysis |

- Output fields are `S`, `E` and `MTEMP`. `STATEV` is not written to the result file.
- Only small strain is handled. Finite-strain arguments are passed with neutral values ([Chapter 3](3-Interface.html)).
- Only self-contained Abaqus UMATs are supported. A UMAT that calls Abaqus utility routines cannot be built.
- hfStudio only displays and saves user materials. Only the analyzer (hfAnalyzer) loads the DLL.
