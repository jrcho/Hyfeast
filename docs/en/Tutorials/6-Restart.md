# 6 Restart { #restart }

This tutorial creates two analysis paths from saved states of a solid cantilever and continues a normally stopped analysis. For behavior and file rules, see [Restart](../Finite-Element-Analysis/4-Restart-and-Continuation.html).

## 6.1 Prepare the example { #prepare }

Copy the following four files together from `Examples/Tutorials/6-Restart/` to a separate working folder, such as `D:\Work\Restart`. Generate results in that folder rather than in the original example folder.

**Table T.6.1** Input files for the restart example

| File | Role |
|---|---|
| `restart-model.inp` | Shared solid cantilever model, included by other inputs; not a standalone analysis |
| `restart-base.inp` | Source calculation with 10 increments and requested saved points at 0.4 and 0.7 |
| `restart-branches.inp` | Creates two new Steps from the source HDB |
| `restart-stop.inp` | Same model with 100 increments for stopping and continuation |

Prepare a command-line environment as described under [Opening a CLI shell](../hfAnalyzer/3.1-Running.html#open-cli-shell). Run the following commands in the working folder containing the four files.

```bat
cd /d D:\Work\Restart
```

The model is the 2.4 by 0.30 by 0.60 m concrete block of [3 Solid Cantilever](3-Solid-Cantilever.html) (elastic modulus 30 GPa, Poisson's ratio 0.2) with a finer mesh. `*ParametricModel, Type=Block3D, Name=Cantilever` divides X, Y and Z into 64, 8 and 16 parts, creating 8,192 `C3D8I` elements and 9,945 nodes. All nodes of the fixed face `Cantilever-NX` are fixed, and the free-end face `Cantilever-PX` carries a Z traction of -100 kPa. The face area is 0.30 × 0.60 = 0.18 m², so the total load is -18 kN. The displacement is read at node set `Tip`, the center of the free-end face selected with `*Nset, Type=Box`. Values use consistent N, m and s units.

![](../../Tutorials/media/T.6.1.png)
**Figure T.6.1** Solid cantilever model: fixed-end supports (left) and traction on the free-end face (right)

Beam theory including shear deformation gives the tip displacement

$$
u_z=-\left(\frac{PL^3}{3EI_y}+\frac{PL}{\kappa GA}\right)=-(0.512+0.023)=-0.535\;\mathrm{mm},
\qquad
I_y=\frac{0.30\times0.60^3}{12},\;
G=\frac{E}{2(1+\nu)},\;
\kappa=\frac{5}{6}
$$

The analysis value, -0.5318 mm, differs from this by 0.6%. The comparisons below use the analysis values.

**Table T.6.2** Tip Z displacement at each restart state

| State | Tip Z displacement |
|---|---|
| Source `Preload` saved point at 0.4 | -0.2127 mm |
| Completed source `Preload`, 18 kN | -0.5318 mm |
| Completed `Reduced`, 9 kN | -0.2659 mm |
| Completed `Increased`, 36 kN | -1.0636 mm |

With this many elements, HDBs that store stress `S` are large. The source HDB takes about 80 MB, the HDB with the two new paths about 190 MB, and the whole tutorial about 0.5 GB.

## 6.2 Source analysis and saved points { #source }

```powershell
hfAnalyzer restart-base.inp -n 2
```

This creates `restart-base.hdb`. The relevant input is

```text
*Step, Type=Static, Name=Preload
 Uniform, 0.1, 10
...
*RestartPoint, Time=0.4, 0.7
```

The `...` markers abbreviate the explanation; run the supplied complete input. Converged states at 0.4 and 0.7 and final convergence are retained. Check the final displacement in `restart-base-Preload.prn`. The file lists node 5005 of `Tip`, and displacements are in m, so the final Z component -0.000531801 is -0.532 mm.

To create the source in hfStudio, import `restart-base.inp` through **File > Import from File**, save it as `restart-base.hdb` through **File > Save As**, then run the analysis. If the CLI already created the HDB, open it to inspect the same results.

## 6.3 Create two paths from the CLI { #cli-branches }

```powershell
hfAnalyzer restart-branches.inp -k
hfAnalyzer restart-branches.inp -n 2
```

The first command only checks parent states and the execution plan and may be omitted. The second validates the current input and runs the analysis to create `restart-branches.hdb`. If that output already exists, choose another name or preserve the previous job in a separate folder before running.

The supplied input defines new loads `ReducedLoad` and `IncreasedLoad` and selects these parents:

```text
*Restart, File=restart-base.hdb
...
*Step, Type=Static, Name=Reduced, Prev=0.4@Preload
...
*Step, Type=Static, Name=Increased, Prev=last@Preload
```

Both Steps deactivate `TipLoad` and activate their new load. `Reduced` starts at the source's saved 0.4 point. `Increased` starts at its last saved state, 1.0. `Reduced` is not the parent of `Increased`.

Open `restart-branches.hdb` in hfStudio to inspect `Preload`, `Reduced` and `Increased` together. Use **Analysis > View Restart Path...** to inspect each branch's parent boundary. The `Reduced` path includes its parent only through 0.4, while ordinary `Preload` results still retain the source through 1.0.

The example preserves the stored source analysis name, so text results for the new Steps are also named `restart-base-Reduced.prn` and `restart-base-Increased.prn`. Compare their final Z displacements with [section 6.1](#prepare). Changing the output HDB name does not automatically separate existing CSV/PRN paths.

## 6.4 Select a saved state in hfStudio { #gui-branch }

1. Open `restart-base.hdb`. It has results, so it opens in postprocessing mode.
2. In the **Load** panel, enter name `ReducedLoad`, type `SurfaceDistributed` and `Cantilever-PX, Traction, 0, 0, -50000`, then **Apply**.
3. In the **Step** panel, create a new Step named `Reduced` of type `Static`. In the **Prev** row choose `[0.4] @ [Preload]`, enter the body of the `Reduced` Step from `restart-branches.inp` (increments, deactivating `TipLoad`, activating `ReducedLoad`, outputs) and **Apply**. The Model Tree shows `Reduced* (Static)`. Omit the `Increased` Step and its load for this exercise.
4. If needed, use **Check Model** on the toolbar and confirm that Output shows `Restart plan: Reduced - run from 0.4@Preload`. This check may be omitted.
5. Press **Restart** (the branch) on the toolbar and set the output HDB to `D:\Work\Restart\restart-gui.hdb` to avoid collisions with the CLI exercise. The Restart input is saved as `restart-gui.inp` next to it.
6. When the new HDB opens, check its `Reduced` results for a tip Z displacement of -0.266 mm.

Both CLI and GUI preserve the source HDB and calculate the new Step in a separate HDB. Do not redefine loads or Steps already present in the source under the same names.

## 6.5 Continue after a normal stop { #continue }

```powershell
hfAnalyzer restart-stop.inp -n 2
```

While it is running, press `Ctrl+C` once to request a normal stop and wait for saving and exit. Request the stop before the calculation finishes. This input takes tens of seconds depending on the PC. Pressing it after the 0.4 saved point makes the stop position easy to check. If it finishes first, run the same command again; an ordinary inp run overwrites the existing `restart-stop.hdb`. A normally stopped run returns exit code 1 because calculation is incomplete; `Stopped normally; saved state preserved.` in `restart-stop.log` identifies a normally saved stop. `hfAnalyzer -hdb-view restart-stop.hdb` shows `Preload` with a state other than `state=completed` and lists the stop position among the saved positions.

```powershell
hfAnalyzer restart-stop.hdb -k
hfAnalyzer restart-stop.hdb -o restart-resumed -n 2
```

The remaining increments run in `restart-resumed.hdb`; stopped `restart-stop.hdb` is preserved. Final tip Z displacement is -0.532 mm, matching uninterrupted completion. External text output updates `restart-stop-Preload.prn`.

In hfStudio, import `restart-stop.inp`, save it as an HDB and run it. During execution, click the stop button and wait for saving. Confirm **Stopped**, then use **Continue HDB Analysis** to continue the same analysis. Save as another HDB before continuation if a separate working copy is needed.

Running `hfAnalyzer restart-resumed.hdb` on the completed HDB neither calculates nor changes the HDB. If forced termination leaves a working file, follow [temporary HDB handling](../Finite-Element-Analysis/4-Restart-and-Continuation.html#files-and-status).

## 6.6 Checks { #checks }

- Are the source HDB and the new-path output HDB distinct?
- Do the two new Steps select 0.4 and the last saved point respectively?
- Have you distinguished the ancestor prefix in `View Restart Path...` from the full ordinary Step results?
- Does continuation reach the same final displacement as uninterrupted calculation?
- Have you checked the external PRN paths retained independently of the output HDB name?

See [Restart](../Finite-Element-Analysis/4-Restart-and-Continuation.html) for behavior, support and source preservation, and [*Restart](../FE-Commands/16-Modelling.html#restart) and [*RestartPoint](../FE-Commands/14-Step.html#restart-point) for input options.

[7 Importing External Models](7-Import.html) uses the MGT and Abaqus examples in the Tutorials folder to inspect and save imported models.
