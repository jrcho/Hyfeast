# 3. Restart { #restart }

Restart uses the model, results and analysis states stored in an HDB to continue a calculation or create a new analysis path. hfAnalyzer and hfStudio use the same HDB and saved states. This chapter describes their common behavior and file rules. For runnable examples, see [Tutorial 6. Restart](../Tutorials/6-Restart.html); for input syntax, see [*Restart](../FE-Commands/16-Modelling.html#restart) and [*RestartPoint](../FE-Commands/14-Step.html#restart-point).

## 3.1 Operations { #operations }

**Table 3.1** Programs and execution scope for restart operations

| Purpose | hfAnalyzer | hfStudio | Execution scope |
|---|---|---|---|
| Continue an existing analysis | `hfAnalyzer A.hdb` | **Run Analysis / Continue HDB Analysis** | Unstarted analyses in the embedded plan, or remaining increments of an interrupted Step |
| Create a path from a saved state | Run a separate inp beginning with `*Restart` | Add Steps with the Step panel in postprocessing, then **Restart** | New Steps from the selected parent state and runnable unstarted paths |

Continuation preserves completed Steps and performs the remaining calculation. Creating a path selects a completed parent or published saved point and adds newly named Steps and definitions in a separate HDB. Creating a path does not automatically continue the original interrupted Step.

Extracting the embedded input to a separate inp and running it performs a fresh calculation from the beginning. It is distinct from both saved-state operations.

## 3.2 Saved states { #saved-states }

A saved state includes the element, material and analysis-control state required to restore the calculation. Result frames and output fields alone do not constitute a restart state. An HDB may be readable while continuation or parent selection is rejected because execution records or eligible states are missing.

Request selectable saved points under an incremental Step as follows.

```text
*RestartPoint, Time=0.2, 0.4, 0.6:1.0:0.1
```

- Only actual converged positions are saved. Lists and `start:end:spacing` can be combined.
- `Uniform` and `Given` require positions on increment boundaries. `Auto` splits increments at requested positions.
- All requested converged points and final convergence are retained. Referenced or copied eligible states also remain; identical states are listed once.
- While calculation continues, Restart states are written to the HDB only at positions requested by `Time`. Normal completion, a user stop or convergence failure saves the last valid converged state. Failed trial states cannot be selected as convergence.
- After a power loss, crash or forced process termination, continuation from the last saved point is possible only if the working HDB is readable and its saved state validates. An unusable working copy cannot provide recovery; select the preserved original. Request closer recovery points with a `Time` list or range when needed.
- Output fields and `OutFreq`/`OutTime` spacing are independent of saved-state selection. A result frame does not by itself make that position an eligible Restart parent.

### 3.2.1 Supported Step types { #421-supported-step-types }

**Table 3.2** State storage and continuation support by step type

| Step type | Requested position saving | Continuing the same interrupted Step |
|---|---|---|
| Static Standard/Quasi/Arclength | Supported | Continue from the last saved convergence |
| Time-domain Dynamic, direct/modal | Supported | Continue from the last saved convergence |
| Steady/transient Seepage | Supported | Continue from the last saved convergence |
| Frequency/ResponseSpectrum | `Time` rejected | Recalculate that Step from its saved entry state |
| ModelUpdating Static/Modal/Bayesian, ShapeEstimation | `Time` rejected | Recalculate that estimation Step from its saved entry state |
| PostStep/PerformanceEvaluation | `Time` rejected | Reevaluate required postprocessing from results; not physical parents |
| Buckling/frequency-domain Dynamic | Unsupported | HDB continuation unsupported |

### 3.2.2 Selecting a parent { #422 }

**Table 3.3** Parent-state selectors and the states they select

| Specification | Selected state |
|---|---|
| `Prev=B` | Normal completion of B |
| `Prev=last@B` | B's actual last saved convergence |
| `Prev=0.4@B` | B's published saved point at exactly progress coordinate 0.4 |

The first two select the same state for completed B. For failed or interrupted B, specify a saved convergence explicitly. Missing or ambiguous positions are errors; no nearest-state substitution or interpolation occurs. Numeric 1.0 is not an alias for completion.

These forms work in ordinary inputs as well as Restart inputs. In an ordinary input, B runs first in the same analysis and the child Step starts from the state B saved. The 0.4 of `Prev=0.4@B` must then be listed in B's `*RestartPoint, Time=`; otherwise the input is rejected before calculation. Input extracted from an HDB with Steps started from a saved state, and the model left by **Unlock Model** in hfStudio, are ordinary inputs of this form and can be recalculated from the beginning.

Numeric coordinates mean Step pseudo-time for Static Standard/steady Seepage, progress in `TUnit` for Static Quasi/transient Seepage, and normalized arclength progress for Static Arclength. Arclength progress is not the load factor. Time-domain Dynamic uses the global `UnitSystem` time unit, which must match the source HDB in the Restart input and included files. Frequency, ResponseSpectrum and estimation Steps allow only completed parent states.

## 3.3 Continuing an existing analysis { #continue }

### 3.3.1 hfAnalyzer { #431-hfanalyzer }

```powershell
hfAnalyzer A.hdb -k
hfAnalyzer A.hdb
```

`-k` checks without copying files or calculating. For each unfinished Step it shows where the run continues, as in `Continue plan: Preload - continue from 0.55`, and it warns when an `A.tmp.hdb` is left. Execution copies the entire source to `A.tmp.hdb` and performs the remaining calculation there. The source is replaced only after normal termination and successful HDB saving. Convergence failure and normal user stop also update the source when their valid states have been saved. A crash, forced termination or save failure preserves the source.

To preserve the source and continue in another HDB:

```powershell
hfAnalyzer A.hdb -o B
```

The entire source is copied to `B.hdb` for calculation; `A.hdb` remains unchanged. An existing `B.hdb` is rejected. A completed HDB is unchanged without `-o`; with `-o`, it is copied in full without recalculation.

During a CLI run, `Ctrl+C` or `Ctrl+Break` requests a normal stop. The current increment is allowed to converge, then its state is saved before stopping. A stop position missing from the Step's `*RestartPoint` is added to it ([*RestartPoint](../FE-Commands/14-Step.html#restart-point)). A request received during preparation, including overconstraint processing, is checked after preparation and before the first increment starts. A long QR or matrix-solver call can delay handling the request; a Step without increments may wait until its current operation finishes. Subsequent analysis and postprocessing Steps are not executed after a stop. PostHistory for available results and external output saving still run. Wait for saving and process exit. Do not substitute closing the console or forcibly terminating the process.

### 3.3.2 hfStudio { #432-hfstudio }

Open the HDB and run **Analysis > Run Analysis / Continue HDB Analysis**. hfStudio passes the current file to hfAnalyzer, uses the same continuation procedure and reopens the saved HDB afterward. Opening a file alone does not calculate. During execution, the analysis button becomes a stop button. After a stop request, Studio waits for the solver to save and exit; it does not forcibly terminate it merely because a timeout has elapsed.

To calculate in another working file, save as a separate HDB before running. Stored analysis names and external output paths can remain unchanged when an already analyzed HDB is saved under another name. See [Analysis](../hfStudio/2.6-Analysis.html) for menu details.

## 3.4 Creating a path from a saved state { #new-path }

### 3.4.1 hfAnalyzer { #441-hfanalyzer }

Begin the new input with `*Restart` and define a new Step referring to a parent state.

```text
*Restart, File=A.hdb
*Step, Type=Static, Name=C, Prev=0.4@B
 Uniform, 0.1, 10
*Output
 D, S, E
```

```powershell
hfAnalyzer A-restart.inp -k
hfAnalyzer A-restart.inp
```

The default output is `A-restart.hdb`; `-o B` selects another output name. Neither default nor explicit output overwrites an existing HDB. `File=` and relative output paths are relative to the top-level Restart inp folder.

The new HDB contains the entire source embedded input model, Multi-path, existing results and eligible states. The source HDB remains unchanged. The new HDB alone supports result viewing, postprocessing and continuation. Original definitions cannot be overwritten. To change loading, define a newly named load, then deactivate the original load and activate the new one in the new Step.

`-k` is optional. Use it to inspect parent states and generations, the execution/preservation/deferred plan and external dependencies before running. You can run directly without a prior check; execution validates the current input and required files.

### 3.4.2 hfStudio { #442-hfstudio }

1. With the source HDB open in postprocessing, create the new Steps in the **Step** panel and choose the saved state to start from in the **Prev** row, `[state] @ [parent Step]`. Create new loads in the **Load** panel.
2. Applied items are not written into the source HDB; they wait for a Restart. The Model Tree shows a `*` after the Step name.
3. If needed, check without calculation with **Check Model** on the toolbar. This check is optional.
4. Press **Restart** on the toolbar and choose the output HDB name. Studio writes a `*Restart` input from the waiting items to the `.inp` of the same name and runs it. The successfully saved new HDB opens with its results.

See [hfStudio Restart](../hfStudio/2.6-Analysis.html#restart-saved-state) for the screens.

If the original failed or interrupted Step must also continue, run **Continue HDB Analysis** separately on the output HDB.

## 3.5 Multi-path and result scope { #paths-and-results }

A new path is frozen to the selected parent generation and frame boundary. If C starts at B's 0.4 point, completing B later does not move C's starting point. B's later results and other branches remain in the full-copy HDB.

**Analysis > View Restart Path...** in hfStudio shows the frozen ancestor prefix from the root through the selected Step, together with that Step's frames. Double-clicking a frame displays its results. Ordinary Step views can also show other branches and later parent frames.

Step results and explicit PostStep/History target ranges retain their scope. C-only History does not automatically gain ancestor rows. Use `*PostHistory` for new observations of past results when saved fields support them.

Inspect Step paths and saved positions with `hfAnalyzer -hdb-view A.hdb`, then remove a selected Step and dependent paths with `hfAnalyzer -hdb-remove A.hdb C`. In hfStudio, review the affected scope in the result tree's **Remove Analysis Path...** dialog and apply removal. Removal updates embedded Steps, relationships and corresponding results together, preserving common predecessor Steps used by other paths. External CSV/PRN files are not deleted.

## 3.6 File preservation and execution outcome { #files-and-status }

### 3.6.1 A leftover temporary HDB { #461-a-leftover-temporary-hdb }

If `A.tmp.hdb` remains, the next execution without `-o` reports the full paths of the source and temporary file and stops. It does not automatically delete, overwrite, reuse or promote the temporary file.

1. Check both full paths in the diagnostic.
2. Choose the HDB to use. To use the temporary file, first preserve the existing source under another name, then rename the temporary file. If choosing the original, preserve the leftover temporary file under another name as well.
3. Check the selected HDB. Calculate only after it passes file and continuation-state validation.

Opening results in a viewer does not establish that continuation is possible. hfStudio displays a normal stop as **Stopped** and partial results without completion records as **Incomplete (termination unknown)**. Saved states are checked before continuation.

### 3.6.2 External files and exit codes { #462-external-files-and-exit-codes }

Copying an HDB does not automatically give external CSV/PRN files new job names. Outputs can update their originally defined paths; check for collisions between source and branch jobs. Give new Step outputs distinct file names. Explicitly referenced User Material DLLs and external PE HDBs are also required separately and appear in check output.

Check calculation completion and saving separately. A normal stop during an ordinary CLI analysis returns exit code 1 because the calculation is incomplete. Valid saved states after a normal stop or convergence failure can still support continuation. A new-Step Restart returns 0 when the current request's calculation, saving and required outputs succeed, even if original incomplete Steps remain. Failure of the current calculation or required outputs returns 1.

## 3.7 Related documentation { #references }

- [*Restart](../FE-Commands/16-Modelling.html#restart): source HDB declaration
- [*RestartPoint](../FE-Commands/14-Step.html#restart-point): saved-position requests
- [Running hfAnalyzer](../hfAnalyzer/3.1-Running.html): CLI options, paths and output rules
- [hfStudio Analysis](../hfStudio/2.6-Analysis.html): GUI analysis, Restart and path management
- [Tutorial 6. Restart](../Tutorials/6-Restart.html): saving, branching and continuation with a cantilever example
