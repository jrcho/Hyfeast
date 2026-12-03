# 2 Input { #input }

## 2.1 *Material, Type=User { #material-user }

Defines a material by a user material plugin (DLL).

```
*Material, Type=User, Name=name
 library[, symbol][, NState=nstatv][, NProps=nprops][, Unsymm=Yes|No][, Thread=Yes|No][, Density=density]
 props_1, props_2, ...
 [props_n+1, ...]
```

##### Keyword line

!!! note ""
	- __Name=name:__ Material name. It must be at most 80 bytes in UTF-8 (26 Korean characters). The name is passed to the plugin as `CMNAME`.

##### First dataline (required)

!!! note ""
	- __library:__ Path of the plugin DLL (required). An absolute path is recommended. A relative path is searched first from the folder of the input file read by the analyzer (the folder of the HDB file when an HDB is run), then from the working directory. Both `\` and `/` can be used as folder separators (e.g. `plugins/mymat.dll`, `D:/UMAT/mymat.dll`). Enclose a path containing spaces in double quotes.
	- __symbol:__ Name of the function to call (optional, default `hf_umat_v1`).
	- __NState=nstatv:__ Number of user state variables (`STATEV`) (optional, default 0). Corresponds to Abaqus `*DEPVAR`.
	- __NProps=nprops:__ Number of properties (optional). If given, it must equal the total number of PROPS values; otherwise input stops with an error. Copy n from Abaqus `*USER MATERIAL, CONSTANTS=n`.
	- __Unsymm=Yes|No:__ `Yes` uses the unsymmetric tangent returned by the plugin as is. `No` symmetrizes it as $(C+C^T)/2$ (optional, default `No`). Corresponds to Abaqus `*USER MATERIAL, UNSYMM`.
	- __Thread=Yes|No:__ `Yes` calls the plugin from several threads at the same time (in parallel). If any material using the same DLL specifies `No`, all material calls to that DLL run one at a time (optional, default `Yes`). When `No` is needed is explained in [Section 2.3](#thread).
	- __Density=density:__ Density for mass and self-weight (optional, default 0). Corresponds to Abaqus `*DENSITY`.

The `key=value` items after `library` and `symbol` may be omitted and given in any order. Keys are not case-sensitive, and each key may be given only once.

##### PROPS datalines (required)

!!! note ""
	- __props_1, props_2, ...:__ Every dataline from the second one holds material properties (`PROPS`); several lines are joined in order. Only numbers are allowed, and empty values (`1,,2`) are not.

## 2.2 Input rules { #rules }

- **Units:** Hyfeast does not know the meaning of PROPS and does not convert their units. Give them in the model unit system. Reading a user material from a file with a `UnitSystem` different from the model stops with an input error. hfStudio also rejects global unit system changes that require converting a user material, preserving the existing model values and unit system.
- **DLL path:** When hfStudio imports an `.inp` from another folder and saves it as an HDB elsewhere, the base of a relative path changes. Use an absolute path unless the DLL moves together with the input file.
- **When DLLs are loaded:** DLLs are loaded once after the input is read and before the analysis starts, and the DLLs of all user materials in the model must exist. `*TestMaterial` runs while the input is read, so it loads the DLL of its material at that point. Materials sharing a DLL load it once. Input checking (`hfAnalyzer -k`) does not start the analysis, so it does not verify the DLL path or exported functions. The DLL of a material used by `*TestMaterial` is still loaded under `-k`, and the material test runs and creates or overwrites its output file.
- **Sections:** As with other materials, give the material name in `*Section`. It can also be used in shell sections (`*Section, Type=Shell`). It cannot be used as a cell material of beam sections.
- **hfStudio:** In the material editor choose type `User` and type the datalines as text. Saving writes the entered datalines back unchanged. hfStudio does not load the DLL.

## 2.3 Choosing Thread { #thread }

Hyfeast computes elements in parallel threads (the thread count of `hfAnalyzer -n`), so plugin calls for different integration points happen at the same time. The buffers Hyfeast passes to the plugin are created for every call and the state of each integration point is stored separately, so the only place where values can mix during concurrent calls is inside the plugin.

**Table 2.1** Material plugin calls by Thread setting

| Setting | Behavior |
|---|---|
| `Thread=Yes` (default) | The plugin is called from several threads at the same time when all materials using the same DLL specify `Yes`. |
| `Thread=No` | Calls from all materials using the same DLL run one at a time. Calls to other DLLs and the rest of the element computation stay parallel. |

Specify `Thread=No` if the plugin does any of the following.

**Table 2.2** Plugin operations affected by concurrent calls

| Inside the plugin | Problem when called concurrently |
|---|---|
| Keeps intermediate values in `COMMON` blocks, `SAVE` variables, `DATA`-initialized variables that are modified, or C `static`/global variables | Values being used for one integration point are overwritten by another, giving wrong results |
| Reads a file or table on the first call into `SAVE` variables ("initialize once") | Several threads initialize at the same time, corrupting the table or reading it twice |
| Writes debug output to a file or the screen | Output lines of different calls are mixed |
| Is Fortran built by hand without `/recursive` | The compiler may place local arrays in static memory, and threads corrupt each other's values (`build_umat.cmd` sets `/recursive`) |
| Calls an external library that is not thread-safe | May malfunction, depending on the library |

Notes:

- `Thread=No` only prevents concurrent access. Keeping a history per integration point in shared variables is wrong even when calls are sequential. Values per integration point belong in `STATEV`.
- With `Thread=No` the analysis slows down as more elements use the same DLL. If the plugin can be changed, removing the shared variables and using `Thread=Yes` for all materials is better.
- Running the whole model with one thread (`hfAnalyzer -n 1`) has the same effect, but every element computation becomes sequential and it is slower.
- Abaqus also calls UMATs from parallel threads. Such UMATs need locks (`MutexLock`) added to the source in Abaqus as well; `Thread=No` makes Hyfeast apply that lock without changing the source.
- If unsure, analyze the same model with `-n 1` and with several threads and compare. Different results mean `Thread=No` is needed. Equal results do not prove safety (mixing may happen only occasionally), so make the final decision by checking the source for the items above.

## 2.4 Correspondence with Abaqus input { #abaqus-input }

**Table 2.3** Mapping Abaqus user material inputs to Hyfeast

| Abaqus | Hyfeast (first dataline) |
|---|---|
| `*MATERIAL, NAME=steel` | `*Material, Type=User, Name=steel` |
| UMAT source (`umat.for`) | DLL built with `build_umat.cmd abaqus umat.dll umat.for`, given as `library` |
| `*USER MATERIAL, CONSTANTS=8` | `NProps=8` |
| `*USER MATERIAL, UNSYMM` | `Unsymm=Yes` |
| `*DEPVAR` 13 | `NState=13` |
| `*DENSITY` | `Density=...` |
| Value lines under `*USER MATERIAL` | Datalines from the second one (PROPS) |

## 2.5 Example { #example }

```
# C plugin with E and nu
*Material, Type=User, Name=steelElastic
 plugins/hfUmatElasticC.dll, Density=7.85e-9
 200000., 0.3

# Abaqus UMAT built with the bridge: 13 state variables, 8 constants
*Material, Type=User, Name=steel
 umat\umatmst3.dll, NState=13, NProps=8, Density=7.85e-9
 200000., 0.3, 300., 0.
 400., 0.1, 450., 0.5

# UMAT with an unsymmetric tangent that keeps global state
*Material, Type=User, Name=concreteDP
 "D:\My Plugins\ConcreteDP.dll", NState=24, NProps=11, Unsymm=Yes, Thread=No
 30000., 0.2, 30., 3.0, 0.1, 1.16, 0.667
 35., 0.0015, 0.05, 0.9

*Section, Type=Solid, Name=Block
 steel
```
