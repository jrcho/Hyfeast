# 19. HDB File Structure

## 19.1 Overview

An HDB is an HDF5 file containing model input and analysis results, with the `.hdb` extension. hfStudio reconstructs the model from the embedded input and reads the frames and fields from the result Steps. The root holds the input string and the result Step groups. Execution and restart records, stored text output and PostPlot settings have their own groups at the same level as the result Steps.

![The HDB root has a model input attribute and result Step, checkpoint, output text, and PostPlot groups. An arrow from the embedded input points to a 2D portal-frame input example to the right of the structure diagram. A result Step contains nodal degrees of freedom and fields stored by frame.](../../FE-Commands/media/19.1.png)
**Figure 19.1** Model input, result Steps and frames, and execution and postprocessing data in an HDB

## 19.2 Model and result groups

**Table 19.1** Contents of HDB model and result groups

| Location | Contents |
|---|---|
| Root `model` attribute | Embedded inp string including model, Step and History definitions |
| Root `ExecutionSchema`, `ExecutionStarted`, `ExecutionModel`, `ExecutionModelName` attributes | Execution-record format, started flag, original analysis definition and model name |
| `/Checkpoints/1`, `/Checkpoints/2`, … | Entry, converged, completed/failed states, input resources and output-retry records |
| `/OutputText` | Append-only chunks of History/Print data for re-export |
| `/Step-1`, `/Step-2`, … | Result Step groups numbered in storage order |
| Step `Name` attribute | Result Step name |
| Step `TargetElement`, `TargetLoad`, `TargetConstraint` attributes | Arrays of output target element-set, load and constraint names |
| Step `Output` attribute | Stored field and sensor names |
| Step `StepStatus` attribute | Execution result status |
| Step `HeaderCommitted` attribute | Whether the result Step header has been committed |
| Step `NodalDofs` dataset | Two-column integer array of node IDs and output DOF patterns |

The root's `model` attribute stores nodes, elements, sets, surfaces, materials, sections, constraints, loads, and analysis Step definitions together in one inp string. A group such as `/Step-1` holds results from that input. The group number follows storage order, and the Step name is in the `Name` attribute. A PostStep appends its definition and results to the same HDB. See [Running hfAnalyzer](../hfAnalyzer/3.1-Running.html#hdb-utilities) for input extraction.

`TargetElement` and `TargetConstraint` identify the element sets and constraints selected for output. These can differ from the full sets used in the analysis. `TargetLoad` identifies the loads active in the Step. `Output` lists the field and sensor names to look for in each frame.

Each row of `NodalDofs` contains a node ID and a DOF bitmask. For example, 7 represents translations X, Y and Z, and 63 represents X, Y, Z, RX, RY and RZ. To interpret the components of a nodal vector such as `D`, look up the mask for the same node ID. A component-only request such as `D.X` does not require this dataset.

## 19.3 Frames and fields { #hdb-frames }

### Frame index and time

The `Frame-1`, `Frame-2`, … groups within a result Step are output frames. The group number is the frame index within that result Step. `stime` contains the Step time, a progress coordinate, or an output-specific value such as the natural frequency. Several frames can share the same `stime`, so use the group index to distinguish them. `rtime` is the accumulated physical time, `lf` is the load factor, and `label` is the display name used in the viewer and in `*Print` output.

For physical-time analyses, `Static, Quasi` and `Seepage, Transient` use `TUnit`, while time-domain `Dynamic` uses the time field of the global `UnitSystem`. A pseudo-time analysis uses `stime` as a progress coordinate and does not advance `rtime`. The stored `rtime` uses the physical-time unit of the current Step. For a Step without physical time, it uses the unit of the preceding physical-time Step on that path, defaulting to seconds when there is none.

**Table 19.2** Progress coordinate and display name by frame output type

| Output type | `stime` | `label` |
|---|---|---|
| Ordinary analysis output | Step time or progress coordinate | `Frame-<n>` |
| Frequency mode | Natural frequency | `Mode-<n>` |
| ResponseSpectrum mode | Natural frequency | `RSMode-<n>` |
| ResponseSpectrum case or combination | 0 | `RSCase-<n>` |
| PostStep | Output rule index, starting at 0 | Supplied name or `Post-<n>` |
| ShapeEstimation | Output index, starting at 0 | `Shape-<n>` |
| PerformanceEvaluation | 0 | `Performance-1` |
| ModelUpdating | 1 | `Update` |

### Field and sensor records

Each field or sensor is a named dataset within the frame. Each record has a 64-bit integer `id` and a variable-length numeric array `data`. The array uses single or double precision according to the output precision setting.

**Table 19.3** Meaning of each record by result type

| Result type | `id` | `data` |
|---|---|---|
| Nodal field | Node ID | Values for the output DOFs. For example, `D` contains displacement and rotation |
| Element field | Element ID | Component, layer and integration-point values defined by the element's output rules |
| Sensor | Point ID within the sensor | Four values in order: X, Y and Z displacement, then the sensor value |
| Whole-model scalar | Placeholder 0 | A single scalar for the entire model |

See [Step Result](15-Step-result.html) for the component, layer, and integration-point output rules.

`ESE` and `EKE` are element scalars; `ALLESE` and `ALLEKE` are whole-model scalars. Whole-model values are not attached to fictitious elements. `FSE` is not an HDB field.

### Beam cantilever HDB example

Running [Tutorial 2. Beam Cantilever](../Tutorials/2-Beam-Cantilever.html#run) creates `tutorial-beam-cantilever.hdb`. These paths and values show how to find results inside that file.

```text
/                                         model (embedded input)
/Step-1                                   Name = Service
    NodalDofs                             [9, 63] (tip node)
    Frame-1/                              label = Frame-1, stime = 0, rtime = 0, lf = 0
    Frame-2/                              label = Frame-2, stime = 1, rtime = 0, lf = 1
        D                                 id = 9, data ≈ [0, 0, -0.0004608, 0, 0.000256, 0]
        FN                                nodal reaction
        BSF                               beam section forces
```

The `D` record for tip node 9 has six components as specified by mask 63. The third is the Z displacement, approximately $-0.4608\,\mathrm{mm}$. This is a pseudo-time static analysis, so `rtime` is still 0 at the last frame, where the load factor is 1.

## 19.4 PostPlot

`/PostPlot/State` stores graph settings; datasets under `/PostPlot/Cache` store graph caches. Save As preserves these along with the model and existing results. PostHistory continues to produce external CSV files separately.

`SourceSteps` retains the Step name and unique result-group identity associated with each saved result-array position. A curve is not restored using a different Step that later occupies that position after deletion. Group IDs are not reused.

## 19.5 Abnormally terminated files

Direct continuation requires an HDB with execution records and a valid saved state. Results from an HDB without execution records may remain viewable, but the program does not infer that it is unrun, complete or resumable. Opening a file does not start calculation, and successful opening alone does not authorize continuation.

Execution states use schema version 3, an internal format managed by the program. Checkpoint attributes `Step`, `Kind`, `Phase`, `Frames`, `Schema` and `Committed` identify the owning Step, record kind, phase and committed frame range. `Kind` distinguishes physical/postprocessing Step records (0), external-output records (1) and input resources (2). Only records marked `Committed=1` are used; an invalid latest committed state is not silently replaced with an older state.

The following five one-dimensional arrays preserve field names and types without creating an HDF5 object for every small state item. They are separate from result frames and do not contain byte images of external rst files.

**Table 19.4** Datasets for restart state fields

| Dataset | Type | Contents |
|---|---|---|
| `FieldIndex` | I64 | Five integers per field: type, name offset, name byte count, value offset and value count |
| `Names` | U8 | UTF-8 bytes of field names |
| `Integers` | I64 | Integer state values |
| `Reals` | F64 | Double-precision state values |
| `Strings` | U8 | String bytes |

The `FieldIndex` type codes are integer (0), real (1) and string (2), distinct from the record `Kind`. Name/string offsets count bytes; integer/real offsets count elements of their arrays. Bounds, continuity, duplicates, types and real-value finiteness are validated. Converged states retain double precision independently of result-output precision. Other execution schemas are not read through compatibility conversion.

Incremental points use `PointSchema`, `HasPosition`, `Position` and `Retained` to describe progress and retention. The public catalog includes requested, referenced/copied, latest saved converged and completed states, without listing duplicate termination records at the same position. While calculation continues, converged states are recorded only at requested save points; normal completion, a user stop or convergence failure records the last valid converged state. Physical record counts may differ from selectable point counts. Generation, result and output-text IDs are not reused after intermediate groups are removed.

A stop or failure at an already saved state records a `Termination` attribute on the same generation. On failure, `LastValidPhase` retains the preceding valid phase and `Phase` indicates failure. The state arrays are not duplicated.

A Restart HDB stores the embedded input, execution model, embedded resources, original material identities and each child's frozen parent generation/frame boundary. Incomplete preparation or invalid frozen references reject continuation. The source HDB is not consulted later to substitute its current last state. Explicit external DLL/PE HDB base folders are retained separately.

Cooperative stop and nonconvergence are reflected after a valid HDB save. If forced termination, power loss or saving failure makes the working copy unusable, return to the preserved original. A user-selected working copy can continue from its saved point when both the file and state validate. Leftover working copies are never automatically used, deleted or promoted. See [Running hfAnalyzer](../hfAnalyzer/3.1-Running.html#section_1) for selection and continuation.

## 19.6 Reading from Python { #hdb-python }

An HDB is a standard HDF5 file, so Python can read it directly with h5py. Neither hfStudio nor hfAnalyzer runs; only h5py and NumPy need to be installed. The target is an HDB closed after the analysis ended normally, and it is opened read-only.

The script below lists the Steps and their stored fields in the cantilever HDB, reads the nodal displacements in the last frame, and builds the load factor–displacement history of tip node 9. To use another file, change the file name, Step name, and node ID.

```python
import h5py
import numpy as np


def numbered(group, prefix):
    """Return the child groups named <prefix>-<n> in numeric order."""
    names = [k for k in group if k.startswith(prefix + "-")]
    return [group[k] for k in sorted(names, key=lambda k: int(k.split("-")[1]))]


def read_field(frame, name):
    """Return the IDs and the value array of each ID for a field or sensor."""
    records = frame[name][()]
    return records["id"], list(records["data"])


with h5py.File("tutorial-beam-cantilever.hdb", "r") as hdb:
    # Result Steps by name, with their frame count and stored fields
    steps = {step.attrs["Name"][0]: step for step in numbered(hdb, "Step")}
    for name, step in steps.items():
        print(name, len(numbered(step, "Frame")), list(step.attrs["Output"]))

    frames = numbered(steps["Service"], "Frame")

    # Displacement of every node in the last frame
    ids, values = read_field(frames[-1], "D")
    disp = np.vstack(values)  # every node has the same number of components here
    row = np.argmax(np.abs(disp[:, 2]))
    print("node", ids[row], "uz", disp[row, 2])

    # Load factor and displacement history of one node
    node = 9
    history = []
    for frame in frames:
        ids, values = read_field(frame, "D")
        row = np.flatnonzero(ids == node)[0]
        history.append((frame.attrs["lf"][0], values[row][2]))
    print(np.array(history))
```

Follow these rules when reading.

- Sort Steps and frames by the number at the end of the name. In string order `Frame-10` comes before `Frame-2`. Do not assume the numbers are consecutive.
- The result Step name is in the `Name` attribute, not in the group name. Attributes are read as one-element arrays, so take `[0]`.
- The `id` of a record is the actual node, element or sensor number. It differs from the row position, so look records up by `id`.
- The length and component order of `data` depend on the field and its target. Nodal fields follow the output DOFs in `NodalDofs`, and element fields follow the output definition of the element. Records of different lengths cannot be stacked with `np.vstack`.

To view results in ParaView, use [Exporting VTU/PVD results](../hfAnalyzer/3.1-Running.html#hdb-export-vtu).
