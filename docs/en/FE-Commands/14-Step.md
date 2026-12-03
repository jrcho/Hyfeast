# 14. Step

Analysis-related commands primarily include `*Step` and `*PostStep`. The `*Step` command specifies the stages for performing the actual analysis, while `*PostStep` is used to organize and process the analyzed results.

In the `*Step` command, you can specify analysis types such as Static, Dynamic, and Frequency. By designating a sequence of steps prior to `*Step`, simulations can be structured into multiple analysis phases. Subcommands within `*Step` include `*Activate` and `*Inactivate` for specifying or altering elements, loads, and constraints, as well as `*Solver`, `*NonlinearAlgorithm`, `*Convergence`, `*RayleighDamping`, and `*Modal` for setting analysis options, and `*InitialCondition` and `*State` for the step start state. For output specifications, commands such as `*Output`, `*Print`, and `*History` are available.

When the `*Step` command is executed, an output step named `ResultStep` is created in the HDB file (`.hdb`), where results specified by `*Output` are stored. `*PostStep` operates on an existing `ResultStep` to extract specific results, compute maxima or minima, combine results, and generate a new `ResultStep`.

Names used in `*Step` and `*PostStep` must be unique.

## 14.1 *Step

Defines an analysis step.

```
*Step, Type=type,...  Name=name[, PREV=prevStep, ...]
 ...
```

##### Keyword line
!!! note ""
    - __Type=step_type,...:__ Analysis type and additional options
        * __Static:__ Static analysis
        * __Dynamic:__ Dynamic analysis
        * __Frequency:__ Frequency analysis
        * __ResponseSpectrum:__ Response spectrum analysis
		* __Seepage:__ Seepage analysis
		* __ModelUpdating, ShapeEstimation, PerformanceEvaluation:__ Special analyses. See [18. Special Step](18-Special-step.html)
    - __Name=name:__ Name of the analysis
    - __PREV=prevStep:__ Previous analysis step. Omit to start from the initial state. When specified, the elsets, constraints and loads active in that step are inherited (see [*Activate](#142-activate)). Ordinary input uses a completed predecessor name. Top-level [`*Restart`](16-Modelling.html#restart) input selects saved states using `B`, `last@B`, or `value@B` ([saved state selection](#restart-state)). Step names cannot contain `@`.

This categorizes the analysis types as follows:

▪ Standard Analysis Steps

▪ Static Analysis Steps

  - Standard load-displacement controlled static analysis step

  - Arclength-controlled static analysis step

  - Quasi-static analysis step (time-dependent static analysis)

▪ Dynamic Analysis Steps

▪ Eigen Analysis Steps

  - Frequency extraction analysis step

  - Response spectrum analysis step

▪ Seepage Analysis Step

  - Steady state seepage analysis step

  - Transient seepage analysis step


The way time is handled depends on the analysis type:

▪ Standard Load-Displacement Controlled Static Analysis Step

The given time represents a pseudo-time, interpreted as a load factor.

▪ Arclength-Controlled Static Analysis Step

The time is normalized to a pseudo-time based on the arclength occurring when the load factor is 1 in a linear response. Thus, applying Arclength control in a linear analysis yields the same time increments as the standard method.

The first increment of a step is predicted along the tangent direction. Later increments scale the displacement and load-factor increments of the last converged increment to the current arclength. When both roots of the arclength constraint continue the current increment direction during equilibrium iterations, the residual norm is evaluated for each root, the smaller one is selected, and the choice is logged as `-ArcChoice`.

▪ Quasi-Static Analysis Step

A static analysis that considers time dependency without mass effects. The given time is interpreted according to the `Static, Quasi` row in the time interpretation table below. Time dependency arises in load cases with time functions and in time-dependent material models. To account for time dependency in static analysis, a time-dependent analysis must be performed.

▪ Dynamic Analysis Step

Considers both mass effects and time dependency. The given time is interpreted according to the `Dynamic` row in the time interpretation table below. Supported time integration methods include Newmark and Hilbert-Hughes-Taylor (HHT) methods, specified in `*TimeIntegration`. The default integration method is the Newmark method (or average acceleration method) with coefficients $\gamma=0.5$ and $\beta=0.25$. When using the HHT method, the default value for $\alpha$ is -0.05.

▪ Steady State Seepage Analysis Step

The given time represents a pseudo-time, interpreted as a load factor.

▪ Transient Seepage Analysis

The given time is interpreted according to the `Seepage, Transient` row in the time interpretation table below.


```
*Step, Type=Static, Name=Case2
 Uniform, 0.1, 10
*Activate, Type=Element
 ALL
*Activate, Type=Constraint
 BC
*Activate, Type=Load
 LC2, SelfWeight
*Output
 D,FN,BSF,SSF


*Step, Type=Frequency, Name=Case7
 10
*Activate, Type=Element
 ALL
*Activate, Type=Constraint
 BC
```

In `*Static`, `*Dynamic`, and `*Seepage` analyses, the analysis time increment (or pseudo-time increment in Static analysis) can be specified using one of three options: `Uniform`, `Given`, or `Auto`.  Meanwhile, the times at which results are written via `*Output`, `*Print`, `*History`, etc., are controlled by `OutFreq` or `OutTime`.

```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Uniform, dt, ntime[, TUnit=tUnit], OutFreq=freq
 Given, timeSpec[, TUnit=tUnit], OutFreq=freq|OutTime=timeSpec
 Auto, t0, tmax, dtmin, dtmax, maxInc[, TUnit=tUnit], OutFreq=freq|OutTime=timeSpec
```

- `Uniform` specifies the analysis time using uniform intervals, `Given` specifies the times explicitly, and `Auto` uses automatic increment control.
- With `Auto`, each converged increment sets the size of the next increment from its equilibrium iteration count. If two consecutive increments both converge within 4 iterations, the increment grows by 1.5 times; if both converge within 5 iterations, by 1.25 times (1.25 and 1.15 times for the time-dependent analyses `Dynamic`, `Static, Quasi` and `Seepage, Transient`). If the iteration count reaches 80% of the maximum iteration count (rounded up, at least 6), the increment shrinks to 0.75 times. A failed increment is retried with a size reduced to 0.25–0.75 times depending on the failure cause (cutback), and up to 5 consecutive cutbacks are allowed in one increment. The first increment and the increment right after a cutback are not enlarged even when they converge quickly. The next increment size is chosen between `dtmin` and `dtmax`, but an increment shortened to reach the end time or an `OutTime` output time can be smaller than `dtmin`.
- `OutFreq` and `OutTime` cannot be specified simultaneously. `OutTime` can be used with `Given` and `Auto`.
- `OutFreq=freq` outputs results every freq increments, based on the analysis increment.
- When specified as OutFreq=0, results are output only at the final time.
- With `Given`, every `OutTime=timeSpec` value shall be 0 or one of the specified analysis times. Specify 0 to write the Step-start state.
- With `Auto`, `OutTime=timeSpec` defines output anchors, and analysis increments are adjusted automatically to reach them.
- With both `OutFreq` and `OutTime`, output is always produced at the final time (the last analysis time, or the last successfully converged time when the step stops at the increment limit). When the step stops because it does not converge, the state of the failed attempt is not output, so the last successfully converged time remains only when it was already output as an output time. History output follows the same rule.
- When `Given` or `OutTime` is specified, timeSpec may use a range expression of the form tStart:tEnd:tSpacing. For example, expressions such as Given, 0.5, `2.5:7.5:2.5`, 10 are allowed. In this case, `2.5:7.5:2.5` is interpreted as 2.5, 5.0, 7.5.
- If tEnd in the `tStart:tEnd:tSpacing` range expression does not exactly match the spacing, time values are generated within the range that does not exceed tEnd. For example, 1:10:2 is interpreted as 1, 3, ..., 9, which is equivalent to substituting `1:9:2`.
- `TUnit=tUnit` specifies the step time basis. Supported `tUnit` values are `s`, `min`, `hr`, and `day`. It is required for `Static, Quasi` and `Seepage, Transient`. It cannot be used for other pseudo-time analyses, including `Seepage, Steady`, or for analyses whose time follows the global `UnitSystem` time field.

##### Time interpretation { #time-interpretation }

The following table is the central rule for interpreting `Uniform`, `Given`, `Auto`, and `OutTime` time values.

**Table 14.1** Time interpretation and consistency rules by step type

| Step type | Time class | Meaning and consistency rule |
|---|---|---|
| `Static, Standard/Arclength` | pseudo-time | Load-factor or arc-length progress coordinate. Independent of the global `UnitSystem`. |
| `Dynamic` | physical time in the global `UnitSystem`, if a global `UnitSystem` is defined | Physical time that shall be consistent with inertia, mass, damping, and acceleration-related quantities. |
| `Static, Quasi` | physical time represented by `step-defined time`, independent of the global `UnitSystem` | Physical time not used in inertia terms, but referenced by time-dependent loads and materials. The time unit is specified by `TUnit=tUnit` on the first data line. |
| `Seepage, Steady` | dimensionless progress coordinate | Progress for the load, PTC, or material path. It is not physical time and does not advance `rtime`. |
| `Seepage, Transient` | physical time represented by `step-defined time`, independent of the global `UnitSystem` | Transient seepage time that shall be consistent with permeability, flux, storage terms, and boundary conditions. The time unit is specified by `TUnit=tUnit` on the first data line. |

`step-defined time` means the physical time coordinate defined for a specific analysis step. Its unit is not taken from the time field of the global `UnitSystem`; it follows the `TUnit` specified on the first data line of that step. When a `Static, Quasi` step uses the standard `ConcreteTime` function, the concrete time variable is day-based, so the step `TUnit` must also be `day`.

Hyfeast distinguishes the time coordinate progressing inside a step, `stime`, from the physical time that passes across consecutive steps, `rtime`. Internally, `rtime` is accumulated in seconds, but input and output use the time unit of the corresponding step. `Dynamic` steps use the time field of the global `UnitSystem`; `Static, Quasi` and `Seepage, Transient` steps use `TUnit`. Pseudo-time in `Seepage, Steady` and `Static, Standard/Arclength` is only a progress coordinate and does not advance `rtime`.

When an element is activated, the current `rtime` is recorded as that element's `birthTime`. The element elapsed time `ELTIME` is not a stored field; it is a derived field computed as:

$$
\mathrm{ELTIME}=\mathrm{rtime}-\mathrm{birthTime}
$$

The output unit of `ELTIME` follows the physical time unit of the current step. In pseudo-time steps, `rtime` does not advance, so `ELTIME` is output using the last physical-time value. If there has been no previous physical-time step, `s` is used.



```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Uniform, 0.02, 100, OutFreq=2
```
- Analysis times: 0, 0.02, 0.04, ..., 2 (The initial analysis time is always included)
- Output times: 0, 0.04, 0.08, ..., 2 (The final analysis time is always included.)

```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Uniform, 0.02, 100, OutFreq=0
```
- Analysis times: 0, 0.02, 0.04, ..., 2 (The initial analysis time is always included)
- Output times: 2 (Only the final time is written because OutFreq=0)

```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Given, 0.02, 0.05, 1:5:2, OutFreq=2
```
- Analysis times: 0, 0.02, 0.05, 1, 3, 5 ((The initial analysis time is always included)
- Output times: 0, 0.05, 3, 5 (The final analysis time is always included.)

```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Auto, 0.02, 1, 0.001, 0.02, OutFreq=2
```

- Analysis times: The analysis starts with a time increment of 0.02 and proceeds up to 1.0.
Depending on convergence behavior, the time increment is automatically adjusted within the range (The initial analysis time is always included)
- Output times: Starting from the initial time (0), output is written every 2 analysis increments.
The final analysis time is always included. (The final analysis time is always included.)

```
*Step, Type=Static|Dynamic|Seepage,...,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Auto, 0.02, 1.6, 0.01, 0.02, OutTime=0.03, 0.8:1.2:0.2
```
- Analysis times: The analysis starts with a time increment of 0.02 and proceeds up to 1.6.(The initial analysis time is always included)
Depending on convergence behavior, the time increment is automatically adjusted within the range
- Output times: 0.03, 0.8, 1.0, 1.2, 1.6 (The final analysis time is always included.)

##### Saved state selection { #restart-state }

`Prev=B` selects normal completion. `Prev=last@B` selects actual last saved convergence, equivalent to the default for completed B. `Prev=value@B` selects an exact published progress coordinate. Missing or ambiguous positions are errors; no nearest-point substitution or interpolation occurs. Numeric 1.0 is not a completion alias. These forms work in ordinary inputs as well as Restart inputs: B runs first in the same analysis and saves the state, and the child Step starts from it when its turn comes. In an ordinary input, the value of `Prev=value@B` must be listed in B's `*RestartPoint, Time=`; otherwise the input is rejected before calculation.

**Table 14.2** Meaning of restart coordinates by parent step type

| Parent type | Meaning of numeric coordinate |
|---|---|
| Static Standard/steady Seepage | Step pseudo-time |
| Static Arclength | Normalized arclength progress, distinct from load factor |
| Static Quasi/transient Seepage | Step progress in its `TUnit` |
| Time-domain Dynamic | Step progress in the global `UnitSystem` time field; `TUnit` is not accepted |
| Frequency/ResponseSpectrum/estimation | Completed parent state only; internal iterations cannot be selected numerically |

Numeric Dynamic parent selection requires the Restart input and included files to use the source HDB's global time unit. A different time unit is rejected before calculation/copying. Mixed-unit coordinates are not guessed, converted implicitly or replaced with another point.

### 14.1.1 *Step, Type=Static

Defines a Static Analysis Step

```
*Step, Type=Static,Standard|Arclength|Quasi,  Name=name, PREV=prevStep, NLGeom=ON|OFF
 Uniform, dt, ntime, OutFreq=freq
 Uniform, dt, ntime, TUnit=tUnit, OutFreq=freq
 Given, timeSpec, OutFreq=freq|OutTime=timeSpec
 Given, timeSpec, TUnit=tUnit, OutFreq=freq|OutTime=timeSpec
 Auto, t0, tmax, dtmin, dtmax, maxInc, OutFreq=freq|OutTime=timeSpec
 Auto, t0, tmax, dtmin, dtmax, maxInc, TUnit=tUnit, OutFreq=freq|OutTime=timeSpec
```

##### Keyword line
!!! note ""
	- __Standard:__ Standard static analysis (Standard load-displacement controlled static analysis step). Standard may be omitted.
	- __Arclength:__ Arclength static analysis (Arclength-controlled static analysis step).
	- __Quasi:__ Time-dependent static analysis (Quasi-static analysis step). Specify `TUnit=tUnit` on the `Uniform`, `Given`, or `Auto` data line.
    - __NLGeom=On|Off:__ Specifies geometric nonlinearity (optional; default: Off). A geometrically nonlinear formulation is not implemented yet. With `On`, even a linear problem is solved on the nonlinear path with equilibrium iterations in every increment, but element geometric stiffness and large deformation are not considered.

##### First data line starting with Uniform (optional)
!!! note ""
	- __Uniform,dtime,ntime:__ Specifies equal time increments for the analysis. It is equivalent to specifying the times as `dtime, 2*dtime, ..., ntime*dtime`. The meaning and unit of `dtime` follow the time interpretation table. `ntime` is a dimensionless integer.
	- __TUnit=tUnit:__ Specifies the step-defined time unit for `Static, Quasi`. It cannot be used for `Static, Standard` or `Static, Arclength`.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final analysis time is output (default value is 1).

##### First data line starting with Given (optional)
!!! note ""
	- __Given,timeSpec:__ Specifies the analysis times explicitly. timeSpec may consecutively include expressions such as t or `tStart:tEnd:tSpacing`. The meaning and unit of each time value follow the time interpretation table.
	- __TUnit=tUnit:__ Specifies the step-defined time unit for `Static, Quasi`. It cannot be used for `Static, Standard` or `Static, Arclength`.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final analysis time is output (default value is 1).
	- __OutTime=timeSpec:__ Specifies analysis times to output. Every value shall be 0 or match a time in the `Given` timeSpec. Specify 0 to write the Step-start state. The final analysis time is always written.

##### First data line starting with Auto (optional)
!!! note ""
	- __Auto,t0,tmax,dtmin, dtmax,maxInc:__ Defines the time increments using automatic incrementation. The meaning and unit of `t0`, `tmax`, `dtmin`, and `dtmax` follow the time interpretation table. `maxInc` is a dimensionless integer representing the maximum number of increments. The default values are 1, 1, 0, 1, 1000.
	- __TUnit=tUnit:__ Specifies the step-defined time unit for `Static, Quasi`. It cannot be used for `Static, Standard` or `Static, Arclength`.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final increment is output (default value is 1).
	- __OutTime=timeSpec:__ Output times. timeSpec may consist of a consecutive sequence of expressions such as t or tStart:tEnd:tSpacing. The meaning and unit of each output time follow the time interpretation table. The specified times are sorted, duplicates are removed, and any times outside the analysis time range are discarded. However, the final analysis time is always included. If the analysis stops at the increment limit, the last converged analysis time is included in the output. If it stops because it does not converge, the state of the failed attempt is not output, so the last converged time remains only when it was already output as an output time.



### 14.1.2 *Step, Type=Dynamic

Defines a Dynamic Analysis Step.

```
*Step, Type=Dynamic, Name=name, PREV=prevStep, NLGeom=ON|OFF
 Uniform, dt, ntime, OutFreq=freq
 Given, timeSpec, OutFreq=freq|OutTime=timeSpec
 Auto, t0, tmax, dtmin, dtmax, maxInc, OutFreq=freq|OutTime=timeSpec
```

##### Keyword line
!!! note ""
    - __NLGeom=On|Off:__ Specifies geometric nonlinearity (optional; default: Off). A geometrically nonlinear formulation is not implemented yet. With `On`, modal dynamic analysis (`*Modal`) cannot be used, and element geometric stiffness and large deformation are not considered.

##### First data line starting with Uniform (optional)
!!! note ""
	- __Uniform,dtime,ntime:__ Specifies equal time increments for the analysis. It is equivalent to specifying the times as `dtime, 2*dtime, ..., ntime*dtime`. The meaning and unit of `dtime` follow the time interpretation table.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final analysis time is output (default value is 1).

##### First data line starting with Given (optional)
!!! note ""
	- __Given,timeSpec:__ Specifies the analysis times explicitly. timeSpec may consecutively include expressions such as t or `tStart:tEnd:tSpacing`. The meaning and unit of each time value follow the time interpretation table.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final analysis time is output (default value is 1).
	- __OutTime=timeSpec:__ Specifies analysis times to output. Every value shall be 0 or match a time in the `Given` timeSpec. Specify 0 to write the Step-start state. The final analysis time is always written.

##### First data line starting with Auto (optional)
!!! note ""
	- __Auto,t0,tmax,dtmin, dtmax,maxInc:__ Defines the time increment with automatic increment settings. `maxInc` represents the maximum increments (default values: 1, 1, 0, 1, 1000). The meaning and unit of `t0`, `tmax`, `dtmin`, and `dtmax` follow the time interpretation table.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final increment is output (default value is 1).
	- __OutTime=timeSpec:__ Output times. timeSpec may consecutively include expressions such as t or `tStart:tEnd:tSpacing`. The meaning and unit of each output time follow the time interpretation table. The given times are sorted, duplicates are removed, and any times outside the analysis time range are discarded. However, the final end time is always included. If the analysis stops at the increment limit, the last converged analysis time is included in the output. If it stops because it does not converge, the state of the failed attempt is not output, so the last converged time remains only when it was already output as an output time.



### 14.1.3 *Step, Type=Frequency

Defines a Frequency Analysis Step.

```
*Step, Type=Frequency, Name=name[, PREV=prevStep]
 nev
```

##### First dataline
!!! note ""
	- __nev:__ requested number of eigenpairs (default 20).


`nev` is interpreted differently depending on the `*Solver` command.

- If there is no `*Solver` command, or if `Range=cutFreq` is specified, `nev` denotes the requested number of eigenpairs. In this case, the number of computed eigenpairs does not exceed `nev`.
- If `Range=lowFreq, highFreq[,maxnev]` is specified in the `*Solver` command, `nev` denotes the requested number of accepted filtered eigenpairs. The final result count is capped by the smaller of `nev` and `maxnev`. With a positive `Threshold=MPR,value`, selection waits until the specified band has been searched even if the accepted count has reached this cap; other filters may stop when the count is reached. If the cap boundary falls inside a multiplicity group, the entire group is preserved, so the result may slightly exceed the cap. If too few modes in the band pass the filter, the result may contain fewer modes than requested.


### 14.1.4 *Step, Type=ResponseSpectrum

Defines a Response Spectrum Analysis Step.

```
*Step, Type=ResponseSpectrum, Name=name[, Prev=prevStep]
 nmode, modeCombination
```

##### First dataline
!!! note ""
    - __nmode:__ Number of modes requested for the eigenvalue analysis. The meaning is the same as `nev` of `*Step, Type=Frequency`.
    - __modeCombination:__ Mode combination method. `SRSS` or `CQC`.

If `Prev` is given, the analysis is performed on the system linearized about the final state of the specified step. The excitation directions and design spectra are specified with the sub-command `*Spectrum` (see [14.10](#1410-spectrum)); one step may contain one or more `*Spectrum` commands. Time increment datalines, `*Modal`, `*RayleighDamping`, `*TimeIntegration`, and `*Convergence` are not allowed.

The combined result of each `*Spectrum` is written to one frame as a response-spectrum envelope. This envelope is an absolute-value result; its sign and time of occurrence are not defined.

##### Example

```
*Function, Type=ResponseSpectrum, Name=KDS17_S3
 KDS17, S3, 0.154
*Function, Type=ResponseSpectrum, Name=KDS17_S1_D02
 KDS17, S1, 0.154, 0.02

*Step, Type=ResponseSpectrum, Name=RS, Prev=gravity
 20, SRSS
*Spectrum, ByFreq, Dir=1,0,0
 0.0, 10.0, 0.02, KDS17_S1_D02
 10.0, 50.0, 0.05, KDS17_S3
*Spectrum, 0.05, Dir=0,1,0, Function=KDS17_S3
*Output
 D, SF
```

### 14.1.5 *Step, Type=Seepage

Defines a Seepage Analysis Step.

```
*Step, Type=Seepage,Steady,  Name=name, PREV=prevStep
 Uniform, dt, ntime[, Path=Load|PTC|Material][, OutFreq=freq]
 Given, timeSpec[, Path=Load|PTC|Material][, OutFreq=freq|OutTime=timeSpec]
 Auto, t0, tmax, dtmin, dtmax, maxInc[, Path=Load|PTC|Material][, OutFreq=freq|OutTime=timeSpec]

*Step, Type=Seepage,Transient,  Name=name, PREV=prevStep
 Uniform, dt, ntime, TUnit=tUnit[, LScheme=None|Auto|Fixed,value][, OutFreq=freq]
 Given, timeSpec, TUnit=tUnit[, LScheme=None|Auto|Fixed,value][, OutFreq=freq|OutTime=timeSpec]
 Auto, t0, tmax, dtmin, dtmax, maxInc, TUnit=tUnit[, LScheme=None|Auto|Fixed,value][, OutFreq=freq|OutTime=timeSpec]
```

##### Keyword line
!!! note ""
	- __Steady:__ Steady state seepage analysis(optional, can be omitted).
	- __Transient:__ Transient seepage analysis. Specify `TUnit=tUnit` on the `Uniform`, `Given`, or `Auto` data line.

##### First data line starting with Uniform (optional)
!!! note ""
	- __Uniform,dtime,ntime:__ Specifies equal time increments for the analysis. It is equivalent to specifying the times as `dtime, 2*dtime, ..., ntime*dtime`. The meaning and unit of `dtime` follow the time interpretation table. `ntime` is a dimensionless integer.
	- __Path=Load|PTC|Material:__ Selects the path for `Seepage, Steady` (optional, default=`Material`). It cannot be used for Transient.
	- __TUnit=tUnit:__ Specifies physical time for `Seepage, Transient`. It cannot be used for Steady.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final progress value is output. The default is 0 for `Seepage, Steady` and 1 for `Seepage, Transient`.

##### First data line starting with Given (optional)
!!! note ""
	- __Given,timeSpec:__ Specifies the analysis times explicitly. timeSpec may consecutively include expressions such as t or `tStart:tEnd:tSpacing`. The meaning and unit of each time value follow the time interpretation table.
	- __Path=Load|PTC|Material:__ Selects the path for `Seepage, Steady` (optional, default=`Material`). It cannot be used for Transient.
	- __TUnit=tUnit:__ Specifies physical time for `Seepage, Transient`. It cannot be used for Steady.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final progress value is output. The default is 0 for `Seepage, Steady` and 1 for `Seepage, Transient`.
	- __OutTime=timeSpec:__ Specifies analysis times to output. Every value shall be 0 or match a time in the `Given` timeSpec. Specify 0 to write the Step-start state. The final analysis time is always written.

##### First data line starting with Auto (optional)
!!! note ""
	- __Auto,t0,tmax,dtmin, dtmax,maxInc:__ Defines the time increments using automatic incrementation. The meaning and unit of `t0`, `tmax`, `dtmin`, and `dtmax` follow the time interpretation table. `maxInc` is a dimensionless integer representing the maximum number of increments. The default values are 1, 1, 0, 1, 1000. For a strongly nonlinear `Seepage, Steady` problem, use a smaller initial progress increment and upper increment bound, such as `Auto,0.1,1,0.01,0.1,1000`, so that Material continuation starts with small increments.
	- __Path=Load|PTC|Material:__ Selects the path for `Seepage, Steady` (optional, default=`Material`). It cannot be used for Transient.
	- __TUnit=tUnit:__ Specifies physical time for `Seepage, Transient`. It cannot be used for Steady.
	- __OutFreq=freq:__ Output increment frequency. If set to 0, only the final progress value is output. The default is 0 for `Seepage, Steady` and 1 for `Seepage, Transient`.
	- __OutTime=timeSpec:__ Output times. timeSpec may consist of a consecutive sequence of expressions such as t or tStart:tEnd:tSpacing. The meaning and unit of each output time follow the time interpretation table. The specified times are sorted, duplicates are removed, and any times outside the analysis time range are discarded. However, the final analysis time is always included. If the analysis stops at the increment limit, the last converged analysis time is included in the output. If it stops because it does not converge, the state of the failed attempt is not output, so the last converged time remains only when it was already output as an output time.

##### Algorithm description

The values entered on a `Seepage, Steady` data line are not physical time. They are values of the dimensionless progress $s$, which indicates how far the analysis has advanced toward the target steady-state problem. `Path` selects the auxiliary problems followed as $s$ changes. For every path, the auxiliary process ends and the original steady-state problem is recovered at $s=1$; therefore, the final progress value shall be exactly 1. Do not specify `TUnit` for Steady. Permeability uses its material `TUnit` when specified; otherwise it uses the global time unit from `*Environment, Type=UnitSystem`. Without a global unit system, all quantities with a time dimension must use the same consistent unit $[T]`; the program neither assumes nor converts them to a particular unit such as seconds or minutes.

The values entered on a `Seepage, Transient` data line are physical time, and their unit is specified with `TUnit`. This setting does not redefine the input unit of permeability. Permeability is converted from its material `TUnit`, or from the global UnitSystem time unit when the material setting is omitted, to the step `TUnit`.

The following paths are available for Steady. The default is `Material` when `Path` is omitted.

**Table 14.3** Quantities varied by steady seepage continuation paths

| `Path` | Quantity varied by the common progress $s$ |
|---|---|
| `Load` | Increases the prescribed loads and pressures to their target values according to $s$. The input material laws are used from the start. |
| `PTC` | Applies the full loads, prescribed pressures, and material laws from the start. A diagonal stabilization term is used at intermediate progress points and removed completely at the endpoint. |
| `Material` | Applies the full loads and prescribed pressures from the start and changes only the VGM relative permeability from its saturated value to the input material value. |

Omitting the `Seepage, Steady` data line is equivalent to `Auto,1,1,0,1,1000, Path=Material, OutFreq=0`. The first attempt solves the original steady-state problem directly at $s=1$. If it fails and `Auto` cuts back the progress increment, Material continuation becomes active at $s<1$.

At every Steady progress increment, the program checks the flow balance over the entire boundary after the nonlinear equilibrium iterations and the PSF boundary interaction have converged and before accepting the increment. The current increment is accepted only when the relative difference between total inflow and outflow does not exceed the internal tolerance $10^{-4}$. If the ordinary convergence criteria are met but the flow balance is insufficient, equilibrium iteration continues at the same increment. If the balance cannot be satisfied within the allowed iterations, the increment fails. `Auto` then reduces the progress increment and retries; `Uniform` and `Given` do not perform automatic cutback.

`LScheme` stabilizes the storage tangent inside each physical time increment of `Seepage, Transient`. It is distinct from `Path`, which selects a steady continuation path, and from `Uniform`, `Given`, or `Auto`, which define the time increments.

**Table 14.4** Storage tangent schemes and applicability

| `LScheme` | Storage tangent | Applicability |
|---|---|---|
| `None` | Uses the material storage tangent evaluated at the current pressure. | Default |
| `Auto` | Determines $L$ from a material-wise upper bound of pressure capacity. A saturated material uses $S_s/\gamma_w$; a VGM material uses the greater of $S_s/\gamma_w$ and the upper bound of $d\theta/dp$ including the air-entry correction. | Saturated or VGM material |
| `Fixed,value` | Applies the user-specified positive $L$ to every seepage material. The unit of `value` is the inverse of the current pressure unit. | Use this mode for a user-defined SWCC. |

For `LScheme=Auto|Fixed`, the storage tangent matrix in the correction equation is

$$
\mathbf M_L=\int_\Omega \mathbf N^{\mathsf T}L\mathbf N\,d\Omega,
\qquad
\mathbf H_{\mathrm{eff}}=\mathbf H_{\mathrm{flow}}+\frac{1}{\Delta t}\mathbf M_L
$$

where $\mathbf N$ is the pressure interpolation matrix, $\Delta t$ is the physical time increment, and $\mathbf H_{\mathrm{flow}}$ is the flow tangent formed by the selected nonlinear algorithm. `LScheme` does not change the actual storage residual $(\theta(p_{n+1})-\theta(p_n))/\Delta t$; consequently, a converged solution satisfies the original transient discrete equation. The `StepCtrl` setting remains applicable. `LScheme=Auto` automatically selects $L$ and does not control the physical time increment. Because the program cannot guarantee a global derivative bound for a user-defined SWCC, `LScheme=Auto` is not allowed for that model.

## 14.2 *Activate

Activates elements, loads, and constraints targeted by the step.


```
*Activate, Type={Element|Load|Constraint}
 target, ...
 ...

```
##### Keyword line for *Activate
!!! note ""
    - __Type=type__
        * __Element:__ Target to be activated is an element
        * __Load:__ Target to be activated is a load
        * __Constraint:__ Target to be activated is a constraint

##### First data line and subsequent data lines
!!! note ""
    - __target:__ Target determined by the specified type, such as Elset, Load, or Constraint

For `Type=Element`, elements used in the analysis step are specified by element set. Element sets activated in the same step must not share common elements.

For `Type=Element`, activated elements record the current `rtime` as their `birthTime`. If an inactive element is activated again, `birthTime` is updated to the reactivation `rtime`, and `ELTIME` is computed from that new activation time.

A step started with `Prev` inherits the active elsets, constraints and loads of the previous step. Activating an inherited target again is an error, so list only the targets added in this step.


When Range/EMMR filtering is active, `nev` is interpreted as a stop threshold rather than a strict hard cap on the final output. The solver stops when the number of accepted filtered modes reaches or exceeds `nev`. If the `nev` boundary falls inside one multiplicity cluster (for example a repeated or near-degenerate eigenvalue cluster), the solver preserves the whole boundary cluster instead of truncating it in the middle. As a result, the final number of reported modes may be slightly larger than `nev`, but one multiplicity cluster is never split only to satisfy the requested count exactly.

For multiplicity clusters that are sensitive to the selected rotational axis or basis orientation, the mode-wise EMMR of each member can vary noticeably from run to run even though the physical cluster is the same. In particular, if one cluster lies near `EMMRThreshold`, the same physical cluster may be accepted in one run and rejected in another only because the basis orientation changed. To reduce this inconsistency, the filter is applied at the multiplicity-cluster level rather than by independently truncating members inside the same cluster. However, this sensitivity can still appear near the threshold when every member of the cluster remains close to the acceptance boundary in a given run.

##### Example

```
*STEP, Type=Static, Name=stage2, Prev=stage1
*Inactivate, Type=ELEMENT
 slab
*Activate, Type=Element
 new_slab
*Inactivate, Type=Load
 pointLoad
*Activate, Type=Load
 lineload
```

## 14.3 *Inactivate

Deactivates elements, loads, and constraints targeted by the step.

```
*Inactivate, Type={Element|Load|Constraint}
 target, ...
 ...
```
##### Keyword line
!!! note ""
    - __Type=type__
        * __Element:__ Target element to be deactivated
        * __Load:__ Target load to be deactivated. See the Faded state in [6. Load](6-Load.html) for how the load is removed.
        * __Constraint:__ Target constraint to be deactivated

##### First data line and subsequent data lines
!!! note ""
    - __target:__ Target determined by the specified type, such as Elset, Load, or Constraint

## 14.4 *Solver

Specify the solver to be used in the analysis step.


```
*Solver, Type=Linear, Pardiso
 IterativeOff|IterativeOn, TryPositiveDefinite|PositiveDefinite|Indefinite

*Solver, Type=Linear, BiCG|BiCGStab|CGS
 None|Jacobi|PardisoS|PardisoD|PardisoDC, TryPositiveDefinite|PositiveDefinite|Indefinite

*Solver, Type=Eigen, General
 Range=lowFreq|lowFreq,highFreq[,maxnev], Threshold=EMMR|MPR,value,\
 Resultant=XY|YZ|ZX|None, ZeroEigTol=tol, Strategy=Expansion|Sweep

*Solver, Type=Eigen, LDR
 Dof, Dof@centerFreq, Load, Load@centerFreq, ...
```

##### Keyword line
!!! note ""
	- __Type=Linear, Pardiso|BiCG|BiCGStab|CGS:__ Specifies the linear solver. The default solver is Pardiso. The data line cannot be omitted; to keep the first item at its default, leave it empty as in `,PositiveDefinite`.
	- __Type=Eigen, General|LDR:__ Specifies the eigenvalue solver. The default solver is General.


##### First data line for Type=Linear, Pardiso
!!! note ""
	- __IterativeOff|IterativeOn:__ Turn the iterative-solver combination off/on (default: IterativeOff).
	- __TryPositiveDefinite|PositiveDefinite|Indefinite:__ Specify the matrix definiteness handling strategy (default: TryPositiveDefinite).

##### First data line for Type=Linear, BiCG|BiCGStab|CGS
!!! note ""
	- __None|Jacobi|PardisoS|PardisoD|PardisoDC:__ Select the preconditioner (default: None). Unsupported options `SSOR`, `ILU0`, and `ILUT` are rejected as input errors.
	- __TryPositiveDefinite|PositiveDefinite|Indefinite:__ Specify the matrix definiteness handling strategy (default: TryPositiveDefinite).

##### First dataline for Type=Eigen, General
!!! note ""
    - __Range=lowFreq:__ Selects eigenvalues greater than or equal to `lowFreq`. The unit is [1/T]. (optional)
    - __Range=lowFreq,highFreq[,maxnev]:__ Selects eigenvalues within the range `[lowFreq, highFreq]`. `maxnev` is the maximum number of eigenvalues to be selected (default: 200). (optional)
    - __Threshold=EMMR|MPR,value:__ Selects a mode if its absolute individual EMMR or its MPR in any excitation direction is at least `value`. Enter a ratio (`0.01` means 1%). A positive MPR threshold requires both bounds in `Range=lowFreq,highFreq[,maxnev]`. If one member of a multiplicity group passes, the entire group is retained. (optional)
    - __Resultant=XY|YZ|ZX|None:__ Evaluates the `Threshold` test with the participation of two directions combined into one resultant. With `XY`, X and Y are combined and Z is tested separately. The EMMR of the pair is the sum of the two components, the MPF is $\sqrt{\Gamma_X^2+\Gamma_Y^2}$, and the MPR denominator is the largest resultant among the band candidates. The default `None` tests each direction individually. (optional)
    - __ZeroEigTol=tol:__ If an eigenvalue is less than or equal to `tol`, it is treated as a zero eigenvalue. The default is `1E-8`. (optional)
    - __Strategy=Expansion|Sweep:__ Selects the eigenvalue filtering strategy. `Expansion` uses the candidate-expansion approach, while `Sweep` uses the filtered-sweep algorithm. The default is `Sweep`. (optional)


##### First data line for Type=Eigen, LDR
!!! note ""
	- __Dof:__ Displacement vector seed in the X, Y, or Z DOF direction
	- __Dof@centerFreq:__ Center frequency corresponding to the displacement vector seed in the specified DOF direction. The unit of centerFreq is [1/T].
	- __Load:__ Load vector seed
	- __Load@centerFreq:__ Center frequency corresponding to the load vector seed. The unit of centerFreq is [1/T].

Linear solvers are used to obtain solutions of linear systems of the form $Kx = f$ where K is a sparse matrix. The default solver is the direct sparse solver Pardiso, but iterative sparse solvers such as BiCG, BiCGStab, and CGS can also be used.

The eigen solver is used to solve the generalized eigenvalue problem of the form $Kx = \lambda Mx$. The default setting is `General`, and special solvers such as LDR (Load-Dependent Ritz) may be applied when needed. The general eigen solver uses either LAPACK or ARPACK depending on the matrix size.

For `Solver, Type=Eigen, General`, the options `Range`, `Threshold`, `ZeroEigTol`, and `Strategy` are available. If `Range=lowFreq` is specified, eigenvalues greater than or equal to `lowFreq` are selected, where the unit is `[1/T]`. If `Range=lowFreq,highFreq,maxnev` is specified, eigenvalues within the range `[lowFreq, highFreq]` are selected, and `maxnev` denotes the maximum number of eigenvalues that may be selected, with a default value of 200. If `Threshold=EMMR,value` or `Threshold=MPR,value` is specified, only the modes whose EMMR (Effective Modal Mass Ratio) or MPR (Modal Participation Ratio) is greater than or equal to the given value are accepted. If `ZeroEigTol=tol` is specified, eigenvalues less than or equal to `tol` are treated as zero eigenvalues, and the default value is `1E-8`. The eigenvalue filtering strategy can be selected with `Strategy=Expansion` or `Strategy=Sweep`; `Expansion` uses the candidate-expansion approach, while `Sweep` uses the filtered-sweep algorithm. The default is `Sweep`.

If a `Range` or `Threshold` condition is specified, the solver searches for modes satisfying the condition by increasing the candidate eigenvalue count, `nev`, step by step. During this process, an internal limit, `nevLimit`, is automatically set to cap the upper bound of the candidate eigenvalue count. This value is determined by considering the number of active mass degrees of freedom, the available memory, and the solver characteristics together. Therefore, even when filter conditions are used, the computation time and memory usage are controlled so that they do not increase excessively.

`Threshold=EMMR` selects modes by their absolute individual EMMR. The cumulative generalized EMMR of an unsymmetric FSI system must not be used as physical mass coverage or as a response convergence criterion. Accumulated EMMR is printed only for symmetric systems.

`Threshold=MPR` uses the largest absolute participation factor in each direction among candidate modes in the specified band as its denominator. For mode $i$ and input direction $k$, $\mathrm{MPR}_{ik}=|\Gamma_{ik}|/\max_{j\in B}|\Gamma_{jk}|$, where $B$ is the candidate set in that band. The same denominator is used for printed MPR after filtering and result-count truncation. Without an MPR filter, the denominator is the maximum participation factor among returned modes, so MPR values from different bands or mode sets must not be directly compared.

In axisymmetric models the X and Y participation of a repeated eigenpair rotates from run to run, so a per-direction test can accept a pair near the threshold in one run and reject it in the next. `Resultant=XY` tests the two directions through their resultant, which is independent of that rotation. The printed MPR of the two combined directions then uses the resultant maximum as its denominator, and the square root of the sum of squares of the two columns is the resultant MPR used by the test. Use `YZ` or `ZX` when the horizontal plane is a different coordinate plane.

For real unsymmetric modes, the right eigenvector has unit Euclidean norm in the solver coordinates, and the left eigenvector is normalized to satisfy $\psi_i^T M\phi_i=1$. The right basis of a repeated eigenvalue is orthonormalized and the left basis made dual to it. Individual MPF and MPR values can still vary with the orientation of a repeated-eigenvalue basis. MPR is a relative indicator dependent on this normalization and on coordinate units; it is not a physical mass ratio.

With a positive MPR threshold, both `Expansion` and `Sweep` search the specified band before final selection. `Expansion` reports an error if the internal candidate limit is reached before the band is covered. For `Sweep`, this limit caps each window's candidate count. With other filters, reaching the candidate limit in `Expansion` is a normal termination reason.

In unsymmetric systems, eigenvalues may in general become complex, so restricting eigenvalues based on a specific real-valued interval may not work properly. On the other hand, in symmetric systems, eigenvalues are always real but may still be computed as negative. Even in this case, a simple frequency-range restriction is not always valid. Therefore, for both symmetric and unsymmetric systems, `Range`-based extraction is reliably valid only in special cases where the eigenvalues are computed as real and nonnegative.

##### Example

```
*Step, Type=Static, Name=1
...
*Solver, Type=Linear, Pardiso
 IterativeOn
...

# Basic Frequency Extraction (maximum 20 eigenvalues)
# Extract up to 20 eigenvalues without applying any additional filtering or sampling conditions.
*Step, Type=Frequency, Name=name
 20

# Frequency Extraction with General Eigen-solver (Range = 10 Hz)
# From an internally chosen number of trial eigenvalues, extract up to 20 eigenvalues
# whose natural frequencies are higher than 10 Hz.
*Step, Type=Frequency, Name=name
 20
*Solver, Type=Eigen,General
 Range=10

# Frequency Extraction with Increasing Trial Eigenvalues (Range = 10–20 Hz)
# Increase the number of trial eigenvalues (e.g., 40, 60, 80, 100, …) and
# extract up to 20 eigenvalues whose natural frequencies fall within the range 10 Hz – 20 Hz.
*Step, Type=Frequency, Name=name
 20
*Solver, Type=Eigen,General
 Range=10, 20

# Frequency Extraction with EMMR Filtering (Range ≥ 10 Hz)
# From an internally chosen number of trial eigenvalues, extract up to 20 eigenvalues
# that satisfy both  conditions of Range and EMMRThreshold
*Step, Type=Frequency, Name=name
 20
*Solver, Type=Eigen,General
 Range=10,  Threshold=EMMR,1E-4

# Frequency Extraction with Range = 10–20 Hz and MPR Filtering
# Increase the number of trial eigenvalues (e.g., 40, 60, 80, 100, …) and
# extract up to 20 eigenvalues that satisfy both conditions of Range and MPR
*Step, Type=Frequency, Name=name
 20
*Solver, Type=Eigen,General
 Range=10, 20,  Threshold=MPR,1E-4
```



## 14.5 *NonlinearAlgorithm

Specifies options related to nonlinear analysis.


```
*NonlinearAlgorithm
 algorithm-spec[, StepCtrl=step-control-spec]

algorithm-spec:
 Picard[, maxIter] | Newton[, maxIter] | \
 MNewton[, maxIter[, kernelUpdate]] | \
 HNewton, r[, maxIter] | \
 HNewton, r0, grow, shrink, tolSwitch[, maxIter] | \
 BFGS[, maxIter[, kernelUpdate]] | Secant[, maxIter[, kernelUpdate]]

step-control-spec:
 None | SchedRelax[, etamin[, beta[, frequency]]] | \
 RelaxBack[, N[, etamin[, etas[, beta]]]] | \
 ArmijoBack[, N[, etamin[, c1]]] | \
 Energy[, N[, etamin[, rho[, etamax[, alpha]]]]]
```

`algorithm-spec` and `step-control-spec` are syntax placeholders and are not
entered literally.

##### First dataline

!!! note ""
	- __Picard:__ Rebuilds the Picard tangent matrix at every equilibrium iteration. It is available only for `Seepage` and is the default seepage algorithm.
	- __Newton:__ Rebuilds the Newton tangent matrix at every equilibrium iteration. It is the default Static/Dynamic algorithm.
	- __MNewton:__ Rebuilds the Newton tangent matrix at the `kernelUpdate` interval and reuses the existing matrix and factorization between rebuilds. The default `StepCtrl` is `Energy` for Static/Dynamic and `ArmijoBack` for Seepage.
	- __HNewton,r:__ Hybrid Newton method with a fixed blend of the reference and Newton tangents. It requires $0<r<1$ and is available only for `Seepage`.
	- __HNewton,r0,grow,shrink,tolSwitch:__ Adaptive Hybrid Newton method that adjusts the blend according to the pressure correction. `r0`, `grow`, and `shrink` must be between 0 and 1, while `tolSwitch` must be greater than 0 and no greater than 1. The recommended starting values are 0, 0.2, 0.3, and 0.1. The fixed and adaptive forms are distinguished by the number of input values.
	- __BFGS|Secant:__ Rebuilds a base matrix at the `kernelUpdate` interval and applies the selected quasi-Newton update between rebuilds. The default `StepCtrl` is `Energy`.
	- __maxIter:__ Maximum number of iterations in one equilibrium loop. The defaults are listed below.
	- __kernelUpdate:__ Interval for rebuilding the coefficient matrix with `MNewton`, `BFGS`, or `Secant`. The default is 80 for Seepage `MNewton` and 8 otherwise.
	- __StepCtrl=None:__ Applies the computed correction without step-length control.
	- __StepCtrl=SchedRelax[, etamin[, beta[, frequency]]]:__ Uses scheduled relaxation. `etamin` is the minimum step length, `beta` is the reduction factor per scheduled step, and `frequency` is the number of iterations per reduction. Here, $0<beta<1$ and `frequency` is a positive integer; their defaults are 0.01, 0.65, and 10, respectively.
	- __StepCtrl=RelaxBack[, N[, etamin[, etas[, beta]]]]:__ Uses relaxation backtracking. `N` is the maximum number of line-search iterations, `etamin` is the minimum step length, `etas` is the initial step length, and `beta` is the reduction factor. Here, $0<etamin<etas\le1$ and $0<beta<1$; their defaults are 20, 1E-4, 1, and 0.5, respectively.
	- __StepCtrl=ArmijoBack[, N[, etamin[, c1]]]:__ Uses Armijo backtracking. `N` is the maximum number of line-search iterations, `etamin` is the minimum step length, and `c1` is the sufficient-decrease constant. Their defaults are 20, 1E-5, and 1E-4, respectively.
	- __StepCtrl=Energy[, N[, etamin[, rho[, etamax[, alpha]]]]]:__ Uses the energy line search. `N` is the maximum number of line-search iterations, `etamin` is the minimum step length, `rho` is the directional-derivative ratio, `etamax` is the maximum extrapolated step length, and `alpha` is the extrapolation amplification factor. Here, $0<rho<1$, $etamin<etamax$, and $alpha>1$; their defaults are 10, 0.01, 0.9, 4, and 2, respectively.

The allowed combinations and defaults depend on the analysis type.

**Table 14.5** Nonlinear algorithms and defaults by step type

| Step | Algorithm | Default `maxIter` | `kernelUpdate` | Allowed `StepCtrl` (**default**) |
|---|---|---:|---:|---|
| Static (`Standard`, `Quasi`, `Arclength`) | `Newton` | 16 | Not used | **`None`**, `RelaxBack`, `ArmijoBack`, `Energy` |
| Static (`Standard`, `Quasi`, `Arclength`) | `MNewton` | 25 | 8 | `None`, `RelaxBack`, `ArmijoBack`, **`Energy`** |
| Static (`Standard`, `Quasi`, `Arclength`) | `BFGS`, `Secant` | 25 | 8 | `None`, `RelaxBack`, `ArmijoBack`, **`Energy`** |
| Dynamic | `Newton` | 16 | Not used | **`None`**, `RelaxBack`, `ArmijoBack`, `Energy` |
| Dynamic | `MNewton` | 25 | 8 | `None`, `RelaxBack`, `ArmijoBack`, **`Energy`** |
| Seepage | `Picard` | 1000 | Not used | `None`, **`SchedRelax`**, `RelaxBack` |
| Seepage | `Newton` | 160 | Not used | `None`, `RelaxBack`, **`ArmijoBack`**, `Energy` |
| Seepage | `MNewton` | 250 | 80 | `None`, `RelaxBack`, **`ArmijoBack`**, `Energy` |
| Seepage | `HNewton` | 1000 | Not used | `None`, **`SchedRelax`**, `RelaxBack` |

The Seepage default is `maxIter=1000` for `Picard` and `HNewton`, 160 for
`Newton`, and 250 for `MNewton`. These defaults apply to steady and transient
analyses with `Uniform`, `Given`, or `Auto` time control. `maxIter` limits each
equilibrium loop and is independent of `maxInc` on the `Auto` data line.

For `Seepage`, `ArmijoBack` and `Energy` are available only with
`Newton` and `MNewton`, which use the Newton tangent. They remain unavailable
for `HNewton` even if its blend reaches 1 during an iteration.

##### Stiffness selection from the correction-displacement and residual-force inner product in static analysis

Material softening or a change in loading direction can cause equilibrium
iterations to revisit similar states without converging. Before applying a
correction, the solver calculates the following value as a signal to review
the stiffness matrix used to obtain that correction:

$$
c=\Delta\mathbf u^T\mathbf R
$$

Here $\Delta\mathbf u$ is the displacement correction and $\mathbf R$ is the
current residual force. When $c<0$, the residual force does negative work on
that correction. The following actions are attempted only when $c$ is clearly
negative beyond roundoff.

- **`*Step, Type=Static` (Standard) or `*Step, Type=Static, Quasi` with `Newton, StepCtrl=None`:** Resolve the **current residual** using the most recent stiffness matrix in the same increment that produced a positive $c$. Use the new correction only if its $c$ is clearly positive; otherwise keep the original Newton correction. Rebuild the current tangent at the next equilibrium iteration. Log the check and selection.

- **`*Step, Type=Static` (Standard) or `*Step, Type=Static, Quasi` with `MNewton`:** If a correction computed using reused stiffness has a clearly negative $c$, immediately assemble the tangent at the current state and resolve the **current residual**. Use the new stiffness and correction only if the new $c$ is clearly positive; otherwise keep the existing stiffness and correction. If the correction already uses a freshly assembled tangent, log the negative value without rebuilding again at the same state. After accepting an early rebuild, restart the `kernelUpdate` interval from that correction and apply the specified `StepCtrl` to the selected correction. Log the early-rebuild selection.

**Other combinations:** For these two `*Step` types, Newton with another
`StepCtrl`, Secant, and BFGS log $c<0$ without changing the stiffness matrix
based on that value.

**`*Step, Type=Static, Arclength`:** The actual displacement correction also
includes a load-factor correction. Consequently, the $c$ above does not
describe the **full correction being applied**, so this check does not select
stiffness or produce a negative-$c$ log. The current implementation rebuilds
stiffness at every equilibrium iteration regardless of the algorithm name;
the selected `StepCtrl` acts on the displacement direction before the
load-factor correction is added.

This behavior does not apply to `Dynamic` or `Seepage`. A positive $c$ does
not guarantee a smaller residual or convergence of the increment.

##### Algorithm description

`*NonlinearAlgorithm` selects the tangent used to compute the correction and
the coefficient-matrix update policy. `StepCtrl` separately controls the step
length applied to that correction.

**Coefficient-matrix update**

`Picard`, `Newton`, and `HNewton` rebuild the coefficient matrix at every
equilibrium iteration. `MNewton` forms a Newton tangent at the start of an
increment, reuses the matrix and its factorization, and rebuilds them at the
interval specified by `kernelUpdate`. The residual and current state are still
recomputed at every iteration. Seepage always rebuilds the matrix at the start
of a new increment, a cutback retry, and a new PSF active-set iteration.
`BFGS` and `Secant` rebuild their base matrix at the `kernelUpdate` interval
and use their respective quasi-Newton updates between rebuilds.

Static arclength analysis is an exception and rebuilds the coefficient matrix
at every iteration regardless of the selected algorithm.

**Algorithm choice for continuum models with strong softening**

For models in which softening can localize cracks at several locations, such
as reinforced concrete continuum models, `Newton` is recommended. When cracks
localize, different equilibrium paths lie close to each other. `MNewton`,
`BFGS`, and `Secant` determine the correction from a reused or approximated
coefficient matrix, so they can satisfy the convergence check while following
an equilibrium path different from that of `Newton`. The difference is small
for models with a single crack location, such as a notched beam, and for
hardening materials. When using `MNewton`, `BFGS`, or `Secant`, compare the peak
load and crack pattern with a `Newton` result of the same model.

**Picard, Newton, and Hybrid Newton tangents**

For seepage analysis, `Picard` uses the reference tangent
$\mathbf K_{\mathrm P}$, which omits the pressure derivatives of material
properties. `Newton` and `MNewton` use the Newton tangent
$\mathbf K_{\mathrm N}$, which includes all available material derivative
terms.

`HNewton` is Hybrid Newton, which blends the Picard and Newton tangents:

$$
\mathbf K_{\mathrm H}(r)
=(1-r)\mathbf K_{\mathrm P}+r\mathbf K_{\mathrm N},
\qquad 0\le r\le1.
$$

The fixed form `HNewton, r` requires $0<r<1$. Use `Picard` for $r=0$
and `Newton` for $r=1$ so that the selected tangent is explicit.

The adaptive form `HNewton, r0, grow, shrink, tolSwitch` adjusts $r$ from
the pressure-correction history. In each PSF active-set equilibrium solve,
the first two pressure-correction directions are computed with the `r0`
tangent. The Picard tangent is used after the second correction has been
applied, and that correction defines the reference magnitude. Subsequent
corrections use

$$
q_k = \frac{\lVert \Delta p_k \rVert_\infty}{\max(\lVert \Delta p_2 \rVert_\infty,p_{guard})}.
$$

where $p_{guard}$ is a small positive internal value that prevents a zero
denominator. When $q_k$ is below `tolSwitch` and continues to improve, $r$
increases by `grow`; otherwise it decreases by `shrink`. A changed PSF active
set resets $r$ and the reference. In transient seepage, they are also reset at
each physical time increment. `grow=1, shrink=1` selects direct switching,
whereas the recommended values `grow=0.2, shrink=0.3` produce a gradual blend.
The updated $r$ is applied to the blended tangent rebuilt at the next
equilibrium iteration.

For `Seepage`, the default `Warmup` value of `*Convergence` is 100 for
`Picard` and 20 for the other nonlinear algorithms.

**Correction step length**

`StepCtrl` determines the step length $\eta_i$ applied to the correction
$\delta\mathbf x^i$ computed from the linearized system:

$$
\mathbf x^{i+1}=\mathbf x^i+\eta_i\,\delta\mathbf x^i.
$$

It does not change the tangent type or the matrix-rebuild interval. `None`
uses $\eta_i=1$. `SchedRelax` reduces the step length according to a prescribed
iteration schedule. `RelaxBack`, `ArmijoBack`, and `Energy` evaluate trial
states during the iteration to select an acceptable step length.

`ArmijoBack` looks for a step length that sufficiently reduces the residual
norm $\tfrac12\lVert\mathbf R\rVert^2$. `Energy` uses the inner product of the
correction and the residual force,

$$
s(\eta)=\delta\mathbf x^{i\top}\mathbf R(\mathbf x^i+\eta\,\delta\mathbf x^i),
$$

which is the negative directional derivative of the energy along the
correction. It requires $s(0)>0$ and accepts $\eta$ when
$\lvert s(\eta)\rvert\le rho\cdot s(0)$. It tries $\eta=1$ first, interpolates
within the interval where $s$ changes sign, and otherwise extrapolates up to
`etamax`. If no sign change is found, $\eta=1$ is evaluated again and used.
This fallback evaluates $s$ only at a few trial points, so it cannot rule
out that $s$ becomes negative between them and the energy increases.
Using $\eta=1$ therefore does not guarantee an energy decrease; the
convergence check decides whether the iteration converges. A quasi-Newton correction is not
guaranteed to reduce the residual norm, so Static/Dynamic `MNewton`, `BFGS`,
and `Secant` use `Energy` by default.

For seepage analysis, `Picard` and `HNewton` support `None`, `SchedRelax`,
and `RelaxBack`. `Newton` and `MNewton` support `None`, `RelaxBack`,
`ArmijoBack`, and `Energy`.

`StepCtrl=None` explicitly means that no line-search procedure is applied.


##### Example

```
*Step, Type=Static, Name=step2
...
*NonlinearAlgorithm
 BFGS, 25, 8, StepCtrl=ArmijoBack

*Step, Type=Static, Name=step2
...
*NonlinearAlgorithm
 Secant, StepCtrl=Energy

*Step, Type=Static, Quasi, Name=cyclic
...
*NonlinearAlgorithm
 Newton, StepCtrl=None
*Convergence
 Force, 0.00001, 0.00001, 0.0001

*Step, Type=Seepage, Name=step2
...
*NonlinearAlgorithm
 Picard, 1000, StepCtrl=SchedRelax

*Step, Type=Seepage, Name=step3
...
*NonlinearAlgorithm
 Newton, 1000, StepCtrl=ArmijoBack

*Step, Type=Seepage, Name=step4
...
*NonlinearAlgorithm
 MNewton, 1000, 8, StepCtrl=Energy

*Step, Type=Seepage, Name=step5
...
*NonlinearAlgorithm
 HNewton, 0.5, 1000, StepCtrl=SchedRelax

*Step, Type=Seepage, Name=step6
...
*NonlinearAlgorithm
 HNewton, 0, 0.2, 0.3, 0.1, 1000, StepCtrl=SchedRelax
```

The last two examples select fixed and adaptive Hybrid Newton, respectively.


## 14.6 *Convergence

Imposing convergence criteria for the standard analysis step

```
*Convergence[, Monitor={On|Off}][, Warmup=n]
 Force, ftol1, ftol2, fmin
 Displacement, XYZ=dtol[,dmin[,dmax|None]], RXYZ=dtol[,dmin[,dmax|None]], P=dtol[,dmin[,dmax|None]], T=dtol[,dmin[,dmax|None]], General=dtol[,dmin[,dmax|None]]
```

##### Keyword line
!!! note ""
	- __monitor:__ monitoring option. ON or OFF. Default OFF.
	- __Warmup=n:__ Number of initial iterations in each nonlinear equilibrium loop during which stagnation and trend-based divergence checks are deferred. The value must be a nonnegative integer, and an explicit value overrides the analysis-specific default. The default is 4 for nonlinear structural analysis, 100 for `Seepage` with `Picard`, and 20 for other nonlinear seepage analyses.

##### First data line for FORCE criteria
!!! note ""
	- __ftol1, ftol2:__ Primary and secondary tolerances for force criteria. Both values are dimensionless. (default 1E-5, 0.01)
	- __fmin:__ Minimum residual reference value `Rmin` used by the force/residual criterion. The default value is 1E-4; for translational DOFs (`XYZ`), this is interpreted physically as 1E-4 N. If *Environment, Type=UnitSystem is defined, that 1E-4 N value is converted to the current global force unit. For rotational DOFs (`RXYZ`), the same force reference value is multiplied internally by the global characteristic length and used as the moment residual floor. For pressure (`P`), temperature (`T`), and unclassified (`General`) DOFs, 1E-4 is used as a raw numerical residual floor in each equation residual's native unit, and no UnitSystem conversion is applied. When `fmin` is specified explicitly, its numeric value is shared by all active residual groups; a later UnitSystem change converts that shared value together so the groups remain equal.

##### First data line for Displacement criteria
!!! note ""
	- __XYZ=dtol[, dmin[, dmax|None]]:__ Relative tolerance, tolerance floor, and tolerance cap for X-, Y-, and Z-displacement. dtol is dimensionless, while dmin and a positive dmax are [L]. An omitted dmin is interpreted as 1E-6 m and converted to the current global UnitSystem. The default dmax is `None`, which disables the cap. (default 0.01, 1E-6, None)
	- __RXYZ=dtol[, dmin[, dmax|None]]:__ Relative tolerance, tolerance floor, and tolerance cap for rotation. All numeric values are dimensionless. The default dmax is `None`, which disables the cap. (default 0.005, 2E-6, None)
	- __P=dtol[, dmin[, dmax|None]]:__ Relative tolerance, tolerance floor, and tolerance cap for pressure. dtol is dimensionless, while dmin and a positive dmax are [F/L^2]. Omitted dmin and dmax values are interpreted as 1 Pa and 10 Pa, respectively, and converted to the current global UnitSystem. (default 1E-5, 1, 10)
	- __T=dtol[, dmin[, dmax|None]]:__ Relative tolerance, tolerance floor, and tolerance cap for temperature. dtol is dimensionless, while dmin and a positive dmax are [K]. An omitted dmin is interpreted as 1E-5 K. The default dmax is `None`, which disables the cap. (default 0.001, 1E-5, None)
	- __General=dtol[, dmin[, dmax|None]]:__ Relative tolerance, tolerance floor, and tolerance cap for unclassified DOFs. Because no common physical unit is defined, dmin and a positive dmax are treated as raw numeric values. The default dmax is `None`, which disables the cap. (default 0.01, 1E-6, None)
	- If dmax is omitted, the default for that physical quantity is used. An explicit `None` disables the cap. A numeric dmax must be positive and not less than the effective dmin.


The convergence criteria for nonlinear analysis are specified. These criteria are ignored in linear analysis and eigenvalue analysis. The following load and displacement conditions are applied for each physical quantity, such as translational motion, rotation, pressure, and temperature.

** Force/Moment criteria

$$
\left\lVert \mathbf r^i_{g,n+1} \right\rVert_2
\le
\max\left(\epsilon_F \left\lVert \mathbf r^1_{g,n+1} \right\rVert_2, R_{min,g}\right)
$$


** Displacement/Rotation/Pressure correction criteria

$$
D_{tol,g}^{i+1}
=
\max\left(
\epsilon_{D,g}\left\lVert \Delta \mathbf u^{i+1}_{g,n+1} \right\rVert_\infty,
D_{min,g}
\right)
$$

Only when a positive $D_{max,g}$ is specified, apply the cap as follows.

$$
D_{tol,g}^{i+1}
\leftarrow
\min\left(D_{tol,g}^{i+1},D_{max,g}\right)
$$

$$
\left\lVert \delta \mathbf u^i_{g,n+1} \right\rVert_\infty
\le D_{tol,g}^{i+1}
$$

The subscript $g$ denotes a physical-quantity group. $\Delta\mathbf u^{i+1}_{g,n+1}$ is the increment accumulated from the previously converged solution to the current iterate, and $\delta\mathbf u^i_{g,n+1}$ is the correction applied in the current iteration. The force criteria use the residual L2 norm, while the correction criteria use the infinity norms of these two increments. If dmax is `None`, the cap update is not applied.

The same $\epsilon_F$ applies to all physical quantities, with the primary tolerance used through iteration 8 and the secondary tolerance from iteration 9. When `fmin` is specified explicitly, its numeric value is shared by the active residual groups. An omitted default follows the force unit only for `XYZ` and `RXYZ`; `P`, `T`, and `General` use a raw value in each residual's native unit. Rotational DOFs use $R_{min}L_{global}$, where $L_{global}$ is the median element-edge length. The correction criteria use quantity-specific $\epsilon_D$, $D_{min}$, and $D_{max}$ values. $D_{min}$ is a floor that prevents an excessively small tolerance, while a positive $D_{max}$ is a cap that prevents an excessively large tolerance. A dmax value of `None` disables the cap.

The default convergence criteria are summarized below.

**Table 14.6** Default force and displacement convergence criteria and units

| Quantity | Force/residual default | Displacement default | UnitSystem handling |
| --- | --- | --- | --- |
| `XYZ` | $\epsilon_F=1E-5, 0.01$, $R_{min}=1E-4$ N | $\epsilon_D=0.01$, $D_{min}=1E-6$ m, `dmax=None` | $R_{min}$ is converted by the force unit, $D_{min}$ by the length unit; no cap. |
| `RXYZ` | $\epsilon_F=1E-5, 0.01$, $R_{min}=1E-4$ N $\times L_{global}$ | $\epsilon_D=0.005$, $D_{min}=2E-6$, `dmax=None` | $R_{min}$ is converted by the force unit and then multiplied by $L_{global}$; $D_{min}$ is dimensionless; no cap. |
| `P` | $\epsilon_F=1E-5, 0.01$, $R_{min}=1E-4$ raw | $\epsilon_D=1E-5$, $D_{min}=1$ Pa, $D_{max}=10$ Pa | Force/residual $R_{min}$ is not converted; $D_{min}$ and $D_{max}$ are converted by the pressure unit. |
| `T` | $\epsilon_F=1E-5, 0.01$, $R_{min}=1E-4$ raw | $\epsilon_D=0.001$, $D_{min}=1E-5$ K, `dmax=None` | Force/residual $R_{min}$ is not converted; $D_{min}$ is a temperature reference value; no cap. |
| `General` | $\epsilon_F=1E-5, 0.01$, $R_{min}=1E-4$ raw | $\epsilon_D=0.01$, $D_{min}=1E-6$ raw, `dmax=None` | No physical unit is defined, so all values are raw numbers; no cap. |

Each nonlinear equilibrium loop checks normal convergence together with residual-history-based divergence (`Divergent`), stagnation (`Stagnated`), and numerical abnormality (`NumericalFailure`). These checks allow an iteration with little prospect of convergence or numerically unreliable values to terminate before reaching `maxIter`.

During the first `Warmup` iterations of each loop, that is, iteration numbers 1 through `n`, `Divergent` and `Stagnated` decisions are deferred so that initial residual changes caused by load redistribution or state transitions are not mistaken for a trend. With `Warmup=0`, trend history begins with the first residual of that loop. When an iteration counter restarts, as in a steady-seepage active-set interaction, the previous history is discarded and a new warm-up and trend history begin. In `Static` (Standard or Quasi) with `Newton, StepCtrl=None`, a change between an applied current-stiffness correction and an applied saved-stiffness correction makes the resulting residual the new trend reference; the same applies when `MNewton` adopts an early-reformed stiffness matrix. Normal convergence checks and the `maxIter` limit remain active during warm-up, while numerical abnormalities are checked independently of warm-up.

This policy and its defaults are independent of Steady/Transient mode and the `StepCtrl` type for `Seepage`. Residual-trend `Divergent` and `Stagnated` checks are not applied to Linear analysis. Modal and Frequency behavior is unchanged.

##### Example

```
*Step, Type=Static, Name=1
...
*Convergence, Monitor=ON

*Step, Type=Static, Name=2
...
*Convergence, Monitor=On
 Force,1E-5
*NonlinearAlgorithm
 BFGS, StepCtrl=Energy
```


## 14.7 *TimeIntegration

Defines the time integration method for dynamic analysis.


```
*TimeIntegration, Type=Newmark,gamma,beta

*TimeIntegration, Type=HHT,alpha
```

##### Keyword line for Type=Newmark
!!! note ""
	- __Type=Newmark, gamma, beta:__ Applies Newmark time integration. gamma and beta are optional, and their defaults are 0.5 and 0.25. A beta of zero or less is an input error.

##### Keyword line for Type=HHT
!!! note ""
	- __Type=HHT, alpha:__ Applies HHT time integration. alpha is optional, and its default is -0.05. A value outside $-1/3 \le \alpha \le 0$ is an input error.

If `*TimeIntegration` is not specified separately, the default is `Newmark, 0.5, 0.25`.

In the Newmark method, coefficients $\beta$ and $\gamma$ are determined based on numerical stability and accuracy. When $\gamma=1/2$, no numerical damping is introduced, whereas if $\gamma>1/2$, numerical damping is introduced. Typically, values of $\gamma=1/2$ and $1/6 \le \beta \le 1/4$ are chosen. With $\gamma=1/2$ and $\beta=1/4$, the acceleration is assumed constant within the time interval, a method known as the average acceleration method. When $\gamma=1/2$ and $\beta=1/6$, the acceleration is assumed to vary linearly within the time interval, known as the linear acceleration method. For numerical stability, the following condition must be satisfied:

$$
\frac{\Delta t}{T_n} <= \frac{1}{\pi \sqrt 2} \frac{1}{\sqrt {\gamma-2\beta}}, ~~	\rm \text{where, } \it T_n \rm \text{ is natural period}
$$

Thus, using the average acceleration method ensures unconditional stability, while the linear acceleration method requires $\Delta t/T_n \le 0.551$ for stability. In finite element problems involving multiple degrees of freedom, it is challenging to meet this stability condition up to higher modes with shorter natural periods (higher natural frequencies). Consequently, the average acceleration method is generally used for its unconditional stability, even if it sacrifices some precision.

The Hilbert-Hughes-Taylor (HHT or $\alpha$-method) extends the Newmark method by introducing controllable numerical damping while maintaining solution accuracy. It is unconditionally stable for values within $-1/3 \le \alpha \le 0$. When $\alpha = 0$, it is equivalent to the Newmark method with the average acceleration method. $\alpha=-0.05$ is the usual choice; $\alpha=0$ gives no numerical damping and $\alpha=-1/3$ the largest. Numerical damping has little effect on low-frequency response and a large effect on high-frequency response.


##### Example

```
*Step, Type=Dynamic, Name=analysis1
 Uniform, 0.02, 24
*TimeIntegration, Type=HHT, -0.05
...
```
## 14.8 *RayleighDamping

Specifies Rayleigh damping values during a dynamic analysis (DynamicStep).


```
*RayleighDamping, Scope=Element|Constraint|System
 Direct, alpha, beta[, target]
 Equivalent, fm, fn, xim, xin[, target]
 ...
```

`Scope` defaults to `Element`, which applies damping to the mass and stiffness contributions of the selected active element sets. `Scope=Constraint` applies damping to the selected active [FarField constraint](5-Constraint.html#farfield) or [AcousticFarField constraint](5-Constraint.html#acousticfarfield). For `AcousticFarField`, it acts on the fluid volume mass and stiffness. `Scope=System` applies $C^R=\alpha M+\beta K$ to the complete coupled matrices, including active constraints such as free surfaces and FSI links. System scope requires one data line and omits the target. A step can use `Element` and `Constraint` together. `System` is exclusive. Separately defined material or boundary viscous damping is added to Rayleigh damping.

Direct coefficients for `System` and `Constraint` must be finite and nonnegative. Equivalent input requires distinct positive frequencies, finite nonnegative damping ratios, and nonnegative resulting coefficients. The frequencies identify the desired calibration modes.

##### First data line and subsequent data lines
!!! note ""
    - __Direct, alpha, beta:__ Specifies the Rayleigh damping coefficients alpha and beta. alpha and beta represent the mass-proportional and stiffness-proportional damping coefficients, respectively. The unit of alpha is [1/T], and the unit of beta is [T]. Both are required.
    - __Equivalent, fm, fn, xim, xin:__ Specifies equivalent damping ratios xim and xin, along with the corresponding natural frequencies of the structure fm and fn (in Hz), usually set to the 1st and 2nd natural frequencies. Typically, xim and xin are set to the same value (all are required).
    - __target:__ In `Scope=Element`, names an active element set and defaults to all active element sets. In `Scope=Constraint`, names an active `FarField` or `AcousticFarField` constraint and is required. Place `*RayleighDamping` after the corresponding `*Activate` command.

When equivalent damping ratios are specified, Rayleigh damping coefficients alpha and beta are calculated and set using the following relation:


$$
\left[ \begin{matrix}
\xi_m \\
\xi_n \\
\end{matrix} \right] =
\frac{1}{2}
\left[ \begin{matrix}
1/\omega_m & \omega_m\\
1/\omega_n & \omega_n\\
\end{matrix} \right]
\left[ \begin{matrix}
\alpha \\
\beta \\
\end{matrix} \right]
$$


In the above, $\omega_m = 2\pi f_m$ and $\omega_n = 2\pi f_n$, and the determined values of $\alpha$ and $\beta$ are constants in the Rayleigh damping matrix, defined as $C^R = \alpha M + \beta K$.


##### Example

```
*Step, Type=Dynamic, Name=1
*Activate, Type=Element
 ELSET1, ELSET2
*RayleighDamping
 Direct, 0.5, 0.1    # Specifies all elsets in Step 1, such as ELSET1, ELSET2

*Step, Type=Dynamic, Name=2
*Activate, Type=Element
 ELSET1, ELSET2
*RayleighDamping
 Direct, 0.5, 0.1, ELSET2    # Sets alpha=0.5 and beta=0.1 for ELSET2
 Equivalent,2.3, 5.7, 0.05, 0.05, ELSET1  # Specifies an equivalent damping ratio of 0.05 for ELSET1
```

```text
*RayleighDamping, Scope=System
 Equivalent, 0.2634541414, 5.716112959, 0.005, 0.02
```

This example fits 0.5% and 2% at the two specified frequencies. At other frequencies, the damping ratio is $\xi(\omega)=\alpha/(2\omega)+\beta\omega/2$.

```text
*Activate, Type=Constraint
 Exterior
*RayleighDamping, Scope=Constraint
 Direct, 0, 0.0064829, Exterior
```

## 14.9 *Modal

Specifies modal analysis and modal damping assignments during dynamic analysis (`*Step, Type=Dynamic`).

```
*MODAL, nmode, dampingRatio[, Elset=targetElset]

*MODAL, nmode, ByIndex[, Elset=targetElset]
 imode, dampingRatio
 fromMode, toMode, dampingRatio
 ...

*MODAL, nmode, ByFreq[, Elset=targetElset]
 fromFreq, toFreq, dampingRatio
 ...

*MODAL, nmode, ByType
 Sloshing, sloshingDampingRatio, threshold
 Default, defaultDampingRatio
```

##### Keyword line
!!! note ""
    - __nmode:__ Requested number of returned modes, with the same meaning as `nev` in `*Step, Type=Frequency`. General range and participation filtering may compute more internal candidates, but the final returned count does not exceed this value.
    - __dampingRatio:__ Uniform modal damping ratio in [0,1). When `ByIndex` or `ByFreq` is omitted, this damping ratio is applied to all participating modes from 1 to nmode.
    - __ByIndex:__ Selects participating modes by mode index. Data lines are required.
    - __ByFreq:__ Selects participating modes by eigenfrequency range. Data lines are required.
    - __ByType:__ Classifies returned modes from the energy fraction of positive `a` terms in active `AcousticImpedance` constraints and assigns damping. It is available only for full-model modal analysis.
    - __Elset=targetElset:__ Specifies the elset participating in the modal analysis (optional). By default, all active elements in the current step are included.

##### First data line and subsequent data lines
!!! note ""
    - __imode, dampingRatio:__ In `ByIndex`, selects one participating mode and its damping ratio.
    - __fromMode, toMode, dampingRatio:__ In `ByIndex`, selects a mode range and its damping ratio.
    - __fromFreq, toFreq, dampingRatio:__ In `ByFreq`, selects participating modes whose eigenfrequencies in Hz fall in the given range, and assigns the damping ratio.
    - __Sloshing, sloshingDampingRatio, threshold:__ Sets the damping ratio for modes satisfying $FSE/ALLESE\geq\text{threshold}$ and the classification threshold. The damping ratio is in `[0,1)` and the threshold is in `(0,1)`.
    - __Default, defaultDampingRatio:__ Sets the damping ratio in `[0,1)` for the remaining modes.

For `ByIndex`, only the modes specified by the data lines participate in the modal analysis. If a mode is specified more than once, it is treated as an input error.

For `ByFreq`, the eigen solve is first performed up to `nmode`, and then only the modes whose eigenfrequencies fall within at least one specified frequency range participate in the modal analysis. Modes outside the specified ranges do not participate. If multiple ranges match the same mode, the later data line overrides the earlier one. If no mode is selected by the frequency rules, an error is raised.

`ByType` sums the stored energy of every positive `a` term in active `AcousticImpedance` constraints into `FSE` and uses

$$
\frac{FSE}{ALLESE}.
$$

Here, `ALLESE` is the whole-model sum of element peak stored energies and conservative constraint storage for the linear mode. Nonlinear element energy is unsupported for this modal classification. An exact `NodeToSurface` constraint with `springCoef=0`, spring damping coefficients, `ViscousBoundary`, the acoustic `b` term, and `AcousticSolidLink` coupling do not add separate stored energy.

Frequency extraction prints the following values when an active `AcousticImpedance` has `a>0` or an active `AcousticFarField` has a `Sloshing` face. Full-model Modal extraction uses the positive `a` terms of active `AcousticImpedance` constraints.

**Table 14.7** Log quantities for acoustic frequency extraction

| Log column | Meaning |
|---|---|
| `ALLESE` | Whole-mode peak stored energy from elements and conservative constraints |
| `FSE` | Sum of peak free-surface stored energy from active `AcousticImpedance` positive `a` terms and `AcousticFarField` sloshing faces |
| `FSE/ALLESE` | Fraction of total stored energy carried by free-surface energy; values near 1 indicate free-surface-energy-dominant modes |
| `Type` | `Sloshing` or `Non-sloshing` classification in `ByType` |
| `ZetaModal` | Modal damping ratio added to the actual time-integration basis |

`ALLESE` is an `*Output` and `*History` result identifier. `FSE` can be requested by Frequency `*History`, but it is not an `*Output` result. `FSE/ALLESE` is not a separate result identifier; it is a ratio calculated directly in the log. Instead of repeating `ALLEKE` in every row, the log prints the maximum of the following quantity over the returned modes as a one-line energy-balance check.

$$
\max_r\left|\frac{ALLEKE_r}{ALLESE_r}-1\right|
$$

Eigenvalues whose relative difference from the first value is no greater than $10^{-8}$ are treated as one repeated eigenvalue. Because individual $FSE/ALLESE$ values can change when the basis rotates within that eigenspace, all related modes are Sloshing when the minimum attainable value is at least the threshold and Default when the maximum is below it. If the threshold lies between those limits, classification depends on the basis and the analysis stops. No extra message is printed when $FSE/ALLESE$ is invariant under basis rotation. When it varies, the log adds a warning below the table with the affected modes, frequency, and attainable minimum and maximum.

Frequency applies no threshold or damping; an unavailable diagnostic energy or ratio is logged as `N/A` with the mode number and reason, and the eigenvalue analysis continues. A `ByType` Modal log also shows the classification and damping assigned to the actual time-integration basis, and any unclassifiable mode stops the analysis before time integration. A missing active `AcousticImpedance` with `a>0` or an unsupported energy evaluation stops `ByType` before time integration. Positive real modes of linear structural and acoustic elements are supported; `ByType` is unavailable for partial modal analysis. In Frequency analysis, a one-line message replaces the table when no active boundary has `a>0`.

Modal analysis is a special technique for performing dynamic analysis on linear systems.

1. In full-model modal analysis, the physical damping matrix from `*RayleighDamping` is projected into modal space. The damping ratios in `*Modal` add modal damping; set them to zero to use Rayleigh damping alone.
2. Only the Newmark method is allowed as the integration method with `*Modal`. If HHT or Frequency is specified as the integration method, an error occurs.
3. In the uniform format, all returned modes participate. `ByIndex` and `ByFreq` select from those modes. Full-model modal analysis may proceed with fewer valid modes than requested when using a General solver with both lower and upper `Range` bounds, or an LDR solver. Full-model LDR uses only real modes from the Ritz space generated by the requested count and seeds; complex pairs are excluded as two columns, and the excluded column count is logged. This treatment does not apply to Frequency analysis. `ByIndex` rejects unavailable mode indices. A General analysis without a finite band, and partial-model modal analysis, must meet the requested mode count.
4. `*Load, Type=Displacement` cannot be applied in modal analysis.
5. Damping forces and reactions in full-model modal analysis include physical Rayleigh damping. Physical reactions from the additional damping specified by `*Modal` are not recovered.
6. Modal analysis can only be applied to linear elsets.
7. If `targetElset` is not specified, modal analysis is conducted on the entire model, which must be a linear system.
8. When `targetElset` is specified, partial modal analysis is performed only for that element set. In this case, only the specified `targetElset` is required to satisfy the linearity condition. This feature can be useful in vehicle-bridge interaction analyses where elements become nonlinear due to changes in contact points.
9. `*Solver, Type=Eigen` may be specified after `*Modal`. In that case, the eigen-solver options are used for the modal extraction. If `*Solver, Type=Eigen` is omitted, the default eigen-solver settings are used.


##### Example

```
*Step, Type=DYNAMIC, Name=1
 Uniform, 0.1, 25
*Activate, Type=Element
 Bridge
*Activate, Type=Constraint
 Boundary
*Activate, Type=Load
 ConcentricLoad
*MODAL, 20, 0.01
*Solver, Type=Eigen, General
 Range=30

*Step, Type=DYNAMIC, Name=2
 Uniform, 0.1, 25
*Activate, Type=Element
 Bridge, Truck
*Activate, Type=Constraint
 Boundary
*MODAL, 20, ByIndex, Elset=Bridge
 1, 0.005
 2, 5, 0.01
 10, 20, 0.02
*Solver, Type=Eigen, General
 Range=0, 30, 60

*Step, Type=DYNAMIC, Name=3
 Uniform, 0.1, 25
*MODAL, 30, ByFreq
 0, 3, 0.01
 3, 8, 0.03
 8, 20, 0.05
```

## 14.10 *Spectrum

Specifies the excitation direction and the design spectrum assignment for the response spectrum analysis (`*Step, Type=ResponseSpectrum`, [14.1.4](#1414-step-typeresponsespectrum)).

```
*Spectrum, dampingRatio, Dir=rx, ry, rz, Function=func[, scaleFactor]

*Spectrum, ByIndex, Dir=rx, ry, rz
 imode, dampingRatio, func[, scaleFactor]
 fromMode, toMode, dampingRatio, func[, scaleFactor]
 ...

*Spectrum, ByFreq, Dir=rx, ry, rz
 fromFreq, toFreq, dampingRatio, func[, scaleFactor]
 ...
```

##### Keyword line
!!! note ""
    - __dampingRatio:__ Uniform damping ratio applied to all modes. The valid range is `[0,1)`. It is used in the CQC correlation coefficients and is not used in the SRSS combination formula.
    - __Dir=rx, ry, rz:__ Excitation direction vector in the global coordinate system. It is normalized internally.
    - __Function=func:__ Name of the design spectrum function applied to all modes. It must be defined with `*Function, Type=MultiLinear` or `*Function, Type=ResponseSpectrum`. The x-axis is the period $T$ [s], and the y-axis is the spectral acceleration coefficient $S_a/g$.
    - __scaleFactor:__ Spectrum scale factor (optional, default $1.0$).
    - __ByIndex:__ Assigns the damping ratio and spectrum by mode number. Datalines are required.
    - __ByFreq:__ Assigns the damping ratio and spectrum by natural frequency range. Datalines are required.

##### First dataline and subsequent datalines
!!! note ""
    - __imode, dampingRatio, func[, scaleFactor]:__ For `ByIndex`, assigns the damping ratio and spectrum function to a single mode. Mode numbers are 1-based.
    - __fromMode, toMode, dampingRatio, func[, scaleFactor]:__ For `ByIndex`, assigns to a mode range. The single/range forms are distinguished by the count of numbers before the function name (two numbers = single mode, three numbers = range).
    - __fromFreq, toFreq, dampingRatio, func[, scaleFactor]:__ For `ByFreq`, assigns to a natural frequency range [Hz]. The range test is `fromFreq <= f < toFreq`.

1. `*Spectrum` can be used only as a sub-command of `*Step, Type=ResponseSpectrum`.
2. Each `*Spectrum` is an independent excitation case and produces one envelope frame.
3. Every mode used in the analysis must receive exactly one (damping ratio, spectrum) pair. Missing or duplicated assignments are errors.
4. If a modal period falls outside the spectrum definition range, the end values are used (flat extrapolation).
5. Modes classified as zero eigenvalues are excluded from the spectrum evaluation with a warning.
6. For unsymmetric systems (e.g., fluid-structure interaction), the left participation factor is used as the excitation magnitude and the right eigenvectors are used for the response recovery. All eigenvalues must be real.

## 14.11 *InteractionControl

Applies boundary conditions and contact conditions that change dynamically during the analysis. Currently, only PSF is supported.

```
*InteractionControl, Type=PSF[, maxIter=maxIter]
 targetNode|targetNGroup, ...
```

##### Keyword line
!!! note ""
	- __maxIter=maxIter:__ Maximum number of iterations used to identify changing boundary conditions and contact conditions (optional; default: 20).


##### First data line
Only one data line is allowed. List multiple targets on the same line, separated by commas.

!!! note ""
	- __targetNode:__ Target node to be designated as PSF (Potential Seepage Face) (required)
	- __targetNGroup:__ Node group to be designated as PSF (Potential Seepage Face) (required). targetNGroup can be specified in the form of an nset, a surface, or a node-number pattern (`start:end:spacing`, where spacing may be omitted when it is 1). If specified as a surface, it refers to the nodes contained in that surface.

PSF (Potential Seepage Face) is valid only for `*Step, Type=Seepage` analyses. PSF indicates candidate locations that may become a seepage face during the analysis.

A PSF node switches between a no-flow state and an atmospheric-pressure state. If the computed pore-water pressure in the no-flow state becomes positive, the node is fixed at $p=0$ to permit outward discharge. If the reaction flux at a node fixed at $p=0$ would require inflow, the pressure constraint is released and the node returns to the no-flow state.

For steady and transient `Seepage`, if the active set repeats A→B→A, the previous active set is retained and accepted as interaction convergence. The release check always uses the unmasked residual at a node fixed at $p=0$.

Therefore, for nodes designated as PSF, you must not prescribe pore-water pressure or total head using `*Constraint, Type=Support` or `*Load, Type=Displacement`.



##### Example

```
*STEP, Type=Seepage, Name=name
...
*InteractionControl, Type=PSF
 downStream
```

## 14.12 *State

Specifies element internal state. Initial values of nodal DOF fields are specified with `*InitialCondition` ([14.13](#1413-initialcondition)).

```
*State, Type=Pretension
 target, value
 ...

*State, Type=Posttension
 target, value
 target, ByStartForce|ByStartIncrementalDelta|ByEndForce|ByEndIncrementalDelta, value
 ...

*State, Type=CableLength
 target, value
 ...

*State, Type=MovingSpringSpeed
 target, value
 ...
```


##### Keyword line
!!! note ""
    - __Type=type:__ Type of the field to specify (required)
		* __Pretension:__ Tensioning tendon by pretension
		* __Posttension:__ Tensioning tendon by posttension(Force hold condition)
        * __CableLength:__ Cable length
        * __MovingSpringSpeed:__ Speed of the moving spring

##### First data line and subsequent data lines
!!! note ""
    - __target:__ Element or elset (required). Pretension and Posttension apply to EmbeddedLine elements, CableLength to Cable elements, and MovingSpringSpeed to MovingSpring elements.
	- __ByStartForce:__ For post-tensioning with Posttension, apply jacking force at the start node (the stress distribution is calculated).
	- __ByStartIncrementalDelta:__ For post-tensioning with Posttension, apply jacking displacement at the start node (the stress distribution is internally calculated).
	- __ByEndForce:__ For post-tensioning with Posttension, apply jacking force at the end node (the stress distribution is calculated).
	- __ByEndIncrementalDelta:__ For post-tensioning with Posttension, apply jacking displacement at the end node (the stress distribution is internally calculated).
	- __value:__ The specified value (required). The unit is [F] for Pretension; in Posttension, it is [F] for ByStartForce and ByEndForce, [L] for ByStartIncrementalDelta and ByEndIncrementalDelta; it is [L] for CableLength and [L/T] for MovingSpringSpeed.

`Pretension` assigns the initial tendon stress distribution in the given analysis step (`*Step`). At the end of the step, the tendon stress distribution evolves to satisfy equilibrium. `Posttension` keeps the initial tendon stress distribution constant within the analysis step. Both `Pretension` and `Posttension` can assign a constant tendon stress. In the case of `Posttension`, additional jacking options (`ByStartForce`, `ByStartIncrementalDelta`, `ByEndForce`, `ByEndIncrementalDelta`) allow jacking at the start or both ends to apply the initial tendon stress. In this process, the curvature friction coefficient and wobble friction coefficient of the tendon are used to calculate the initial distribution. The following rules must be observed:

- An element to which **Pretension** is applied **cannot be assigned any additional Pretension or Posttension**.
- An element to which **Posttension is applied using the `Value` option** **cannot be assigned any additional Pretension or Posttension**.
- When applying **Posttension using a Jacking option** (`ByStartForce`, `ByStartIncrementalDelta`, `ByEndForce`, `ByEndIncrementalDelta`), **both the curvature friction coefficient and wobble friction coefficient of the tendon must not be zero**.
- If **Posttension with Jacking options** is applied multiple times to the same element, **the prestress is introduced sequentially in the order of definition**.


In addition, the `*State` command can also be used for other element types:

- `CableLength` specifies the initial length of Cable elements.
- `MovingSpringSpeed` specifies the moving speed of MovingSpring elements.


##### Example

```
*STEP, Type=Static, NAME=step1
*Activate,Type=Element
 tendon, conc
*Activate,Type=Constraint
 BC
*State, Type=Pretension
 1001, 2000.
*OUTPUT
 D, FN, FK, FE, BSF
*History, Name=pretension1
 step1
 BSE.Ex@1-1, BSF.Nx@1-1,  BSE.Ex@1-2, BSF.Nx@1-2
 EM.11@1001-1, S.11@1001-1
```


## 14.13 *InitialCondition

Specifies initial values of nodal DOF fields at the start of the step.

```
*InitialCondition, Type=WaterTable, Nset=nset, PMin=pressureLimit
 z0
 x1, z1, x2, z2, ...
*InitialCondition, Type=Head
 targetNode|targetNGroup, H
 ...
*InitialCondition, Type=Pressure
 targetNode|targetNGroup, p
 ...
*InitialCondition, Type=Velocity
 targetNode|targetNGroup, dof, value
 ...
```

##### Keyword line
!!! note ""
	- __Type=type:__ Kind of initial value (required)

		* __WaterTable:__ Hydrostatic pressure below a water table and suction above it. `Seepage, Transient` only
		* __Head:__ Nodal total head $H$ [L]. `Seepage, Transient` only
		* __Pressure:__ Nodal pore pressure $p$ [F/L^2]. `Seepage, Transient` only
		* __Velocity:__ Velocity of a nodal DOF [L/T] or [rad/T]. Direct time-integration `Dynamic` only
	- __Nset=nset:__ Node set to which `WaterTable` is applied (optional). If omitted, every pressure DOF node of the active elements in the step is used.
	- __PMin=pressureLimit:__ Lower pressure limit [F/L^2] above the water table for `WaterTable` (optional). No limit if omitted. Same name, sign, and unit as `PMin` of `*Load, Type=SeepageFlux`.

##### Datalines
!!! note ""
	- __z0:__ Elevation of a horizontal water table [L]. `WaterTable` takes exactly one dataline.
	- __x1, z1, x2, z2, ...:__ Vertices of a 2D sloped water-table polyline (the elevation axis is Y in 2D). The number of values is even with at least two points, and $x_i$ must be strictly increasing. Outside the range the end values are extended. In 3D only the horizontal `z0` form is available.
	- __targetNode|targetNGroup:__ Node, node set, surface, or node-id pattern (same notation as `*Load, Type=Displacement`).
	- __H, p:__ Nodal total head or pore pressure. They are equivalent through $p=\gamma_w(H-z)$, where $\gamma_w$ comes from the seepage material connected to the node.
	- __dof, value:__ DOF (`X|Y|Z|RX|RY|RZ`) and velocity for `Velocity`.

`*InitialCondition` is applied **once** at the start of the owning step and is not propagated to the next step; the state then evolves as usual and is carried by `Prev=`. While `*State` assigns element internal state (pretension, cable length, ...), `*InitialCondition` assigns nodal DOF field values. The two commands address different state and may be combined.

The start state of a step is built as follows: (1) the end state of the `Prev=` step, or the default initial state without `Prev=`; (2) `*InitialCondition`; (3) `*State`; (4) time-0 state evaluation (seepage: water content and saturation from the initial pressure; dynamic: damping force from the initial velocity); (5) the first increment. The `STime=0` frame is written only when `OutFreq`/`OutTime` requests it and then contains the values after the initial conditions.

`WaterTable` assigns $p=\gamma_w(z_w-z)$ below the water table $z_w(x)$ and the same (negative) expression above it, clipped to $p\ge p_{\min}$ when `PMin` is given. `Head` and `Pressure` take precedence over `WaterTable`; giving both `Head` and `Pressure` at one node, or the same type with different values at one node, is an error. Two water tables sharing a node are an error; split the region with `Nset`. At nodes with prescribed pressure (`*Load, Type=Displacement` H/P, `Support`) the boundary value governs from the first increment, so a differing initial value jumps at the first increment. Without any P-field initial condition and without `Prev=`, transient seepage starts from the default $H=0$ ($p=-\gamma_w z$). Steady seepage has no physical initial time, so `*InitialCondition` is rejected there; use a steady step with `Prev=` when an equilibrium initial field is needed.

`Velocity` may be assigned to free DOFs only. DOFs fixed by `Support`, prescribed-motion DOFs, and slave DOFs of MPC or transformation constraints are rejected; slave velocities are recovered from their masters. It is not available in Dynamic steps with `*Modal`. An initial displacement is produced by a static step connected with `Prev=`, not by `*InitialCondition`. The initial acceleration keeps the value of the previous step (zero without one); the consistent acceleration $a_0=M^{-1}(f_0-Cv_0-f_k(d_0))$ is not solved. This is exact for an undamped start from equilibrium and otherwise introduces an $O(\Delta t)$ initial-data error in the first increment.

##### Example

```
*Step, Type=Seepage, Transient, Name=Rain, Prev=Stress
 Uniform, 0.1, 100, TUnit=day
*InitialCondition, Type=WaterTable, PMin=-20000
 0, 8, 10, 4
*InitialCondition, Type=Head
 Reservoir, 16

*Step, Type=Dynamic, Name=Impact, Prev=Dead
 Uniform, 0.01, 200
*InitialCondition, Type=Velocity
 Deck, Y, -1.2
```


## 14.14 *Output

Specifies the output values to be saved in the HDB file (`.hdb`).

```
*Output[, Elset=elset1, elset2, ..., Constraint=constraint1, constraint2, ...]
 field|sensorName,...
 ...
```

##### Keyword line
!!! note ""
    - __Elset=elset1, elset2, ...:__ Target elsets for which results will be output in the HDB file (`.hdb`). If not specified, the elsets designated in `*Activate, Type=Element` are used.
    - __Constraint=constraint1, constraint2, ...:__ Target constraints for which results will be output in the HDB file (`.hdb`). If not specified, constraints designated in `*Activate, Type=Constraint` are used.

##### First data line and subsequent data lines (optional for FrequencyStep)
!!! note ""
    - __field, ...:__ Name of the field
    - __sensorName:__ Name of the sensor for output

`*Output` specifies the node or element field values or sensor values to be output to the HDB file (`.hdb`). Target elsets or constraints can be specified using Element or Constraint. If the target elset or constraint is not specified, the elsets or constraints designated in `*Activate, Type=Element/Constraint` are used. The target nodes are determined by these elsets and constraints. In other words, the target elset is defined by the specified elset, and the target nset is determined by both the specified elset and constraints. Specifying a sensor for output in the data line is independent of the target specified by Element or Constraint.

The HDB file (`.hdb`) has a result Step group for each `*Step`, with `TargetElement`, `TargetConstraint`, and `TargetLoad` attributes ([19.2](19-HDB-file-structure.html#192-model-and-result-groups)). Here, `TargetElement` and `TargetConstraint` correspond to the target elsets and constraints specified in `*Output`. If no target elset or constraint is specified in `*Output`, these match the elsets or constraints specified in `*Activate, Type=Element/Constraint`. `TargetLoad` always corresponds to `*Activate, Type=Load`.

Field values can be distinguished by node or element units as field values.

▪ Node-Level Fields

- `FN`, `FE`: Equivalent nodal loads for applied loads and element loads at nodes
- `FK`, `FC`, `FM`: Internal forces including elastic, damping, and inertial forces
- `D`: Degree of freedom field (displacements, temperature, etc., at nodes; represents modes in frequency analysis)
- `V`: First time derivative of the degree of freedom field (e.g., velocity for displacement, temperature rate, etc.)
- `A`: Second time derivative of the degree of freedom field (e.g., acceleration for displacement, temperature acceleration, etc.)

The relationship for nodal loads is satisfied as FN + FE = FK + FC + FM.

▪ Element-Level Fields

- `BSF`, `BSE`, `BST`: Cross-sectional force, strain, and temperature for beam elements (including truss/cable elements)
- `SSF`, `SSE`, `SST`: Cross-sectional force, strain, and temperature for shell elements
- `SF`, `SE`, `DF`, `DE`: Cross-sectional force and strain for spring elements, and force and strain for damper sections
- `S`: Stress
- `E`, `EM`, `EE`: Total, mechanical, and elastic strain
- `EP`: Plastic strain
- `ENM`, `ETH`: Non-mechanical strain and thermal strain
- `SB`: Back stress
- `ECUN`, `ETUN`: Last committed compressive/tensile unloading strain
- `PEEQ`, `PEEQT`, `PEEQC`: Equivalent plastic strain, and tensile/compressive equivalent plastic strain
- `DAMAGET`, `DAMAGEC`, `DAMAGE`: ConcreteDamage tensile damage, compressive damage, and total damage applied to stress
- `MTEMP`: Material temperature
- `ITR`, `IRD` : interfacial traction and relative displacement
- `ELTIME`: Element elapsed physical time after activation. This is a derived field computed from `rtime - birthTime`.
- `ECR`, `ESH`, `EAG`: Creep strain, shrinkage strain, and aging strain
- `ESE`: Whole-element elastic or stored energy for a linear element. A structural element uses linear stiffness energy, and an acoustic element uses fluid compression energy.
- `EKE`: Whole-element kinetic energy. It is evaluated from the current velocity and is not accumulated over increments. A positive real eigenmode uses the modal peak value.
- `P`, `PRATE`, `H`: Pore pressure, pore pressure rate, and total head at integration points of seepage elements
- `GRADP`, `GRADH`, `FLX`: Pore pressure gradient, total head gradient, and flux (Darcy velocity) at integration points of seepage elements
- `VWC`, `SAT`, `KR`: Volumetric water content, degree of saturation, and relative permeability of seepage materials
- `IRD0`, `IRDM`, `IDMG`: Effective relative displacement at damage onset, maximum effective relative displacement after damage, and damage index of interface materials
- `ED`: Displacement of EmbeddedLine elements
- `SPF`, `MPF`: Stiffness and mass proportional factors from model updating ([18.1](18-Special-step.html#181-step-typemodelupdating))
- Fields prefixed `PE_`: Performance evaluation results ([18.3](18-Special-step.html#183-step-typeperformanceevaluation))

▪ Global Scalars

- `ALLESE`: Whole-model sum of `ESE` over all active elements and stored energy in active conservative constraints
- `ALLEKE`: Sum of active-element `EKE` and, for positive-frequency modes, fluid kinetic energy from active `AcousticFarField` constraints

`ESE` and `EKE` store one value per element rather than an integration-point result. A constraint has no element ID, so it does not produce an individual `ESE` field. `ALLESE` and `ALLEKE` store one whole-model value per frame. Restricting element output with `Elset` does not change the scope of a global sum. Element energy requests do not add global sums automatically, and global requests do not add element fields. Free-surface energy `FSE` is not an `*Output` field.

For a conservative linear structural element,

$$
ESE_e=\frac12\mathbf u_e^T\mathbf K_e\mathbf u_e,
\qquad
EKE_e=\frac12\dot{\mathbf u}_e^T\mathbf M_e\dot{\mathbf u}_e.
$$

Frequency and Modal evaluate peak modal stored energy by substituting the mode vector for $\mathbf u_e$. The S4F artificial drilling stiffness contributes to the linear stiffness, so it is included in `ESE`.

For the pressure formulation of an acoustic element with density $\rho_e$,

$$
ESE_e=\frac{1}{2\rho_e}\mathbf p_e^T\mathbf M_{p,e}\mathbf p_e.
$$

For a positive real eigenmode $r$, its acoustic kinetic energy is

$$
EKE_{e,r}^{\max}
=\frac{1}{2\rho_e\omega_r^2}
\boldsymbol\phi_{p,e,r}^T\mathbf K_{p,e}\boldsymbol\phi_{p,e,r}.
$$

The current implementation supports structural `ESE` and `EKE` for linear elements, acoustic compression `ESE`, and acoustic `EKE` for positive real modes. Requests for `ESE`, `EKE`, `ALLESE`, or `ALLEKE` on nonlinear elements are unsupported and cause an error. Acoustic element `EKE` is unavailable in a general time history. Requesting time-history `ALLEKE` in a step with active acoustic elements or an active `AcousticFarField` raises an error. Frequency modal frames support `ESE`, `EKE`, `ALLESE`, and `ALLEKE`.

`ALLESE` includes stiffness energy from `Spring`, `EarthSpring`, `SpringBoundary`, and `NodeToSurface` with positive `springCoef`, and stored energy from positive `a` terms of `AcousticImpedance`. It also includes stored energy in the fluid volume and on `Sloshing` faces of active `AcousticFarField` constraints. Exact constraints and coupling-transfer terms add no separate storage, and damping terms are excluded.

For the linear stiffness matrix $\mathbf K_c$ assembled by a spring-type constraint, the current stored energy is

$$
E_c=\frac12\mathbf u^T\mathbf K_c\mathbf u.
$$

Frequency and Modal substitute the mode vector for $\mathbf u$. Stored energy from positive `a` terms of `AcousticImpedance` is evaluated by boundary integration and added to the same constraint subtotal.

When a constraint accepts a negative stiffness coefficient, its signed contribution is retained and can reduce `ALLESE`. The Sloshing ratio is defined only for modes with positive total `ALLESE`.


The element field values are output sequentially according to the element points—such as element centroids, nodes, or integration points—depending on the characteristics of each element. For example, when outputting the stress S for a C3D8 element that has 8 integration points, the output appears as follows:

(Element number), (S at the 1st integration point), (S at the 2nd integration point), ... (S at the 8th integration point)

For elements like beam elements, spring/damper elements, and interface elements, a concept called a “cell” is used. For instance, consider a beam element whose cross-section is composed of two different material cells. Suppose each cell contains 10 and 2 material points respectively. When requesting the output of S, the data is printed in the following order:

(Element number), [First cell – S at 1st integration point [10 material points] – ... – S at 4th integration point [10 material points]],
        [Second cell – S at 1st integration point [2 material points] – ... – S at 4th integration point [2 material points]]

This output order can be checked with `*Print`; numeric arrays in HDF5 HDBs use the same order.


▪ Notes
1. In frequency analysis steps (`*Step, Type=Frequency`), frames are output for each mode in the HDB file (`.hdb`). Each frame corresponds to one mode, with the mode shape output in D. The remaining field values represent values induced by this D.
2. Fields may have subcomponents. For example, D includes subcomponents such as D.X, D.Y, D.Z, etc. For details on subcomponents, refer to `*History`.


##### Example

```
*Step, Type=Static, Name=Case1
*Activate, Type=Element
 dam, water, farField
*Output
 D, SF, S, mySensor
*Print, File=Case1.prn
 D@Left, SF@Bearing

*Step, Type=Frequency, Name=FRQ
 10
*Output
 D, SSF, ESE, EKE, ALLESE, ALLEKE
*Print, File=FRQMode.prn
```

## 14.15 *Print

Specifies the result values to be written to a separate file.


```
*Print, File=file
 field[:orientation]@target|sensorName...
 ...
```

##### Keyword line
!!! note ""
    - __File=file:__ Name of the output file in the `*Print` command (optional). If not specified, it is automatically named as `filename-stepname-P#.csv` (where `filename` is the name without extension, and `#` is a sequential number). If `<DB>` or `<STEP>` is included in the filename, they are replaced with the current DB name (name without extension from the input file) and the current step name, respectively. When hfStudio runs the analysis, `<DB>` uses the temporary input name for that run. Outputs directly in the working folder whose names start with `<DB>` are renamed to the model name on completion; outputs in subfolders or with text before `<DB>` retain the temporary name. Specify `File` directly if these outputs require a fixed name.

##### First data line and subsequent data lines
!!! note ""
    - __field[:orientation]@target:__ Field and target for output. For fields defined at nodes, `target` can be a node number, node number pattern, or nset; for fields defined at elements, `target` can be an element number, element number pattern, or elset. The optional orientation is an Orientation coordinate-system name or `GCS`.
    - __sensorName:__ Name of the sensor for output

The `*Print` command is similar to `*Output` but outputs the results as text values for the specified node or elsets.

An orientation transforms results before printing; headings retain `field:orientation@target`. Supported results are nodal vectors `D`, `V`, `A`, `FN`, `FE`, `FK`, `FC`, `FM`; material tensors `S`, `E`, `EM`, `EE`, `EP`, `ENM`, `ETH`, `SB` for continuum and shell elements (including CS6/CS8); and continuum seepage vectors `GRADP`, `GRADH`, `FLX`. Element-local result sets such as `BSF`, `BSE`, `BST`, `SSF`, `SSE`, `SST`, `SF`, `SE`, `DF`, `DE`, `ITR`, `IRD`, and tensor principal/invariant scalars are excluded. Two-dimensional continuum results and two-dimensional nodal results (`X`, `Y`, `RZ`) support only in-plane orientations; a 2D nodal `RZ` only changes sign when the orientation's z axis is $-Z$.

Shell material tensors remain in element-local axes when orientation is omitted. `S:GCS@shellSet` prints global stresses; `S:inc@shellSet` prints stresses in the inc coordinate system. Every integration point, layer and thickness location in the full array is transformed separately. The original HDB storage coordinate system is unchanged.

## 14.16 *RestartPoint { #restart-point }

The `*RestartPoint` command specifies where to save converged states for restarting an analysis.

```text
*Step, Type=Static, Name=B
 Uniform, 0.1, 10
*RestartPoint, Time=0.2, 0.4, 0.6:1.0:0.1
*Output
 D, S, E
```

##### Keyword line

!!! note ""
    - __Time=timeSpec:__ Use once per incremental Step. Accepts lists, `start:end:spacing`, or mixed specifications. Positions must be positive and within the target range. Duplicates merge; no interpolated states are created. `Uniform`/`Given` require existing increment boundaries; `Auto` splits increments at requested positions. Result-output spacing is independent.

While calculation continues, Restart states are written to the HDB only at positions requested by `Time`. Normal completion, a user stop or convergence failure saves the last valid converged state, whether or not `Time` is specified. When a user stop or convergence failure saves a position not in `Time`, it is added to the Step's `*RestartPoint` and reported in the output, so the model's `Time` matches the positions saved in the HDB and a rerun of the same model saves states at the same positions. All requested converged positions, final convergence and referenced/copied eligible states are retained. The same state is listed once. Failed trial states and positions containing only entry state cannot be selected as convergence. After a power loss, crash or forced process termination, continuation from the last saved point is possible only if the working HDB is readable and its saved state validates. If the working copy is unusable, select the preserved original.

**Table 14.8** Restart state storage and continuation by step type

| Step type | `Time` requests | Continuing the same interrupted Step |
|---|---|---|
| Static Standard/Quasi/Arclength | Supported | Continue from the last saved convergence |
| Time-domain Dynamic, direct/modal | Supported | Continue from the last saved convergence |
| Steady/transient Seepage | Supported | Continue from the last saved convergence |
| Frequency/ResponseSpectrum | Rejected | Recalculate only the interrupted Step from its saved entry |
| ModelUpdating Static/Modal/Bayesian, ShapeEstimation | Rejected | Recalculate only the interrupted estimation Step from its saved entry |
| PostStep/PerformanceEvaluation | Rejected | Not physical parents; reevaluate required postprocessing from results |
| Buckling/frequency-domain Dynamic | Unsupported | HDB continuation unsupported |
