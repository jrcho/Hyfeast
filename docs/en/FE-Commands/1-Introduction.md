# 1. Introduction

## 1.1 Input File and Command Block Structure

Hyfeast's command-line finite element analysis program, hfAnalyzer, reads a text input file to perform analysis. The input file is composed of command blocks that start with reserved keywords beginning with `*`, such as `*Node`, `*Element`. Below is an example input file for a simple frame analysis.


```
# Portal Frame Example

*Node
 1, 0., 0.
 2, 0.,10.
 3,10.,10.
 4,10., 0.

*Element, Type=B2D2H, Elset=ALL
 1, 1, 2
 2, 2, 3
 3, 3, 4

*Material, Type=IsoElasticity, Name=beam
 210E9, 0.3, 0, 7700

*Section, Type=Beam, Name=BeamSection, Mass=Lumped
*Cell, Type=Rectangle, MAT=beam
 0.4, 0.1

*Distribution, Type=Section
 ALL, BeamSection

*Constraint, Type=Support, Name=BC
 1, X|Y|RZ
 4, X|Y|RZ

*Load, Type=Concentric, Name=LC2
 2, X, 100E3

*Step, Type=Static, Name=Case1
*Activate, Type=Element
 ALL
*Activate, Type=Constraint
 BC
*Activate, Type=Load
 LC2
*Output
 D, FN, BSF
```

To fold the `*Step` in this example together with its child commands, see the plugin guide for [Notepad++](../index.html#notepadpp) or [VS Code](../index.html#vscode).

The following are the general rules for the input text file.

- If non-Ascii characters such as Korean are present, the file must be encoded in UTF-8.
- The input file is a text file and is parsed line by line in sequence.
- Blank lines are ignored, and explanations (comments) can be written using the `#` character. A `#` inside double quotes does not start a comment.
- The backslash `\` character can be used to concatenate with the next line.
- Reserved keywords are case-insensitive, but user-defined strings (e.g., element set names) are case-sensitive.
- Each line follows a free format such as `n1, n2, n3` or `ID=id1`.
- Parsing tokens are mainly split by the equal sign (`=`) and comma (`,`) characters.
- A string enclosed in double quotes is recognized as a single token.

- For parts that are input as floating-point or integer values, simple arithmetic expressions can be used. For example, `1+2*(10+2)` is valid. If spaces are present inside the expression, it will be split into tokens and thus spaces must not be included. If spaces are present and should be treated as a single token, the expression must be enclosed in double quotes (e.g., `"1 + 2*(10+2)"`).
- Arithmetic expressions may include predefined functions and constants such as in `20*sin(30*deg)`.

    * Functions of the form `f(x)`: `sin`, `cos`, `tan`, `acos`, `atan`, `cosh`, `sinh`, `tanh`, `abs`, `exp`, `log`, `log10`, `sqrt`, `step`, `sgn`
    * Functions of the form `f(x,y)`: `pow`, `max`, `min`
    * Constant: `pi`, `e`, `deg`, `g0` (`g0` is the standard gravity, $9.80665\,\mathrm{m/s^2}$). `g0` is converted to the current model units; for example, it is $9806.65\,\mathrm{mm/s^2}$ in `kN-mm-s-K`. The units follow the global `*Environment, TYPE=UnitSystem`, and inside an `*Include` file that has its own `*Environment, TYPE=UnitSystem`, they follow that unit system. In a [`*Function, Type=String`](8-Function.html#815-function-typestring) expression, they follow the unit system of that function. Without a unit system, $9.80665$ is used.

- If a string input contains spaces, it must be enclosed in double quotes. For example: `*Material, Type=IsoElasticity, Name="the material"`

Commands starting with an asterisk `*` can be broadly categorized into modeling commands, analysis commands, and miscellaneous commands. The following list summarizes the commands.


##### Node Commands

- `*Node`: Define a node.
- `*Nset`: Define an nset.
- `*Ngen`: Generate nodes with a line pattern and assign them to an nset.
- `*Nfill`: Generate nodes with a filling pattern and assign them to an nset.
- `*Ncopy`: Copy an nset.
- `*Nprop`: Define nodal properties.

##### Element Commands

- `*Element`: Define an element.
- `*Elset`: Define an elset.
- `*Elgen`: Generate elements and assign them to an elset.
- `*Elcopy`: Copy an elset.
- `*Section`: Define a section.

##### Load and Constraint Commands

- `*Load`: Define a load.
- `*Constraint`: Define a constraint.

##### Model Definition Commands

- `*Material`: Define a material.
- `*Function`: Define a function.
- `*Surface`: Define a surface.
- `*Geometry`: Define auxiliary geometric entities such as splines and guides.
- `*CoordinateSystem`: Define a coordinate system.
- `*Sensor`: Define a sensor.
- [`*ParametricModel`](13-ParametricModel.html): Define a parametric model.

##### Analysis Commands

- `*Step`: Define an analysis step.
- `*Activate`: Activate elements, constraints, and loads.
- `*Inactivate`: Inactivate elements, constraints, and loads.
- `*InteractionControl`: Apply boundary and contact conditions that change during the analysis.
- `*Solver`: Assign the equation or eigenvalue solver.
- `*Convergence`: Assign convergence criteria.
- `*NonlinearAlgorithm`: Assign the solution algorithm for equilibrium iteration.
- `*TimeIntegration`: Assign a time integration scheme for a dynamic step.
- `*RayleighDamping`: Assign Rayleigh damping for a dynamic step.
- `*Modal`: Set dynamic analysis with modal analysis and assign modal damping ratios.
- `*Spectrum`: Assign the earthquake direction and design spectrum for a response spectrum step.
- `*InitialCondition`: Set the initial condition of a step.
- `*State`: Set the element's state.
- `*Output`: Assign requests for field output for the output file (HDB file).
- `*Print`: Assign requests for printing fields to a specified text file.
- `*Restart`: Assign restart saving and reading.
- `*SensorPair`: Pair sensors with measurement data for a special step.
- `*DesignVariable`: Define a design variable for a special step.

##### Analysis Result Management Commands

- `*PostStep`: Generate a new step from the results of another step.
- `*History`: Assign requests for history output.
- `*PostHistory`: Extract history output from existing steps.
- `*HDB`: Load HDB file (`.hdb`)

##### Modeling Convenience Commands

- `*Include`: Include an external file.
- `*Parameter`: Assign a preset parameter expression.
- `*Distribution`: Assign, clear, or reset element properties.

##### Other Commands

- `*Environment`: Set up the environment.
- `*Stop`: Set up stop conditions.
- `*TestMaterial`: Test the material model for a given strain history.

- File names may be written as either relative paths or absolute paths.
- If a path contains spaces, it must be enclosed in double quotes.
- A relative path is resolved relative to the directory where the input file exists.

Example:

```
*Include, File=model1.inp
*Include, File=templates/model1.inp
*Include, File="templates folder/model 1.inp" # if spaces exist, use double quotes
*Include, File="./templates/frame model.inp" # . means current directory
*Include, File="../frame model.inp" # .. means parent directory
*Include, File="D:/Work/frame model.inp" # absolute path
```

## 1.2 Execution of Analysis

hfAnalyzer is a program that runs on the Command-Line Interface (CLI). You can perform an analysis by typing hfAnalyzer followed by the input file name in the command line.

Open **Hyfeast Command Prompt** from the Start menu, or run `HyfeastCmd.bat` in the [installation folder](../index.html#distribution-folder). In the command prompt with that installation's `Bin` on `PATH`, change to your working folder and enter the analysis commands.

The `Open Hyfeast CLI Here` menu in hfStudio and hf2DStudio opens a separate `cmd.exe` window in the folder of the current working file and adds the current Hyfeast installation's `Bin` to `PATH`. Prepare a saved input file before running: the menu does not automatically save or export the current model.


```
> hfAnalyzer frame.inp
```

An HDB with execution records and the required saved state can continue remaining work through `hfAnalyzer frame.hdb`. See [Restart](../Finite-Element-Analysis/4-Restart-and-Continuation.html) for creating new Steps from saved states and for file rules. To calculate from the beginning, extract the embedded input to a separate inp and run it. Extraction leaves the source HDB unchanged.

```powershell
hfAnalyzer -hdb-extract frame.hdb fresh.inp
hfAnalyzer fresh.inp -o fresh-result
```

There are various additional options available besides specifying the input file; these can be viewed using the `-h` option.


```
> hfAnalyzer -h
```

If you simply type hfAnalyzer without any arguments, the program will start in interactive mode, where you can manually enter the required information such as the input file name.

```
> hfAnalyzer
  ... Type the required information interactively (e.g., input file)
```


When the analysis is executed, several output files are generated. For example, assuming the input file is frame.inp (i.e., you run `> hfAnalyzer frame.inp`), the program creates an `.hdb` file that stores the analysis results. The `.hdb` file is a hfStudio-specific file and has two roles:

- In pre-processing mode, it contains only the input file information (no analysis results).
- In post-processing mode, it includes both the input file data and the analysis results.

HDBs use HDF5 with the `.hdb` extension. There is no format-selection option. An ordinary analysis produces the following files.

```text
frame.hdb
frame.log
frame.chk
...
```

## 1.3 Parameter Input Control { #parameter-input }

### 1.3.1 Basic Usage

When running hfAnalyzer from the command line, parameter input can be controlled using the `-p` option.
The input file should be prepared in advance to use the expressions provided through this `-p` option.

example.inp
```
...
*Material, Type=IsoElasticity, Name=concrete
 <E>, 0.18

*Node, Offset=<BaseN>
 1, 10, 0, 1
...
```

In this case

```
> hfAnalyzer example.inp -p "<E>=20E9, <BaseN>=1000"
```

Running this command replaces `<E>` and `<BaseN>` in the input file with the specified values, and also sets the output file base name to `example-20E9-1000` (output files such as `example-20E9-1000.hdb`, `example-20E9-1000.log`, etc.). The expression after `-p` has the form `"key=value, ..."` and must be enclosed in `""`; in the input file, each key is replaced by its value. Because a key must be distinguishable from other strings, it is recommended to surround it with uncommon symbols such as `<A>` or `$A$`. For example, if you write `"<E>=20E9, <B>=7.3"`, `<E>` is replaced by 20E9 and `<B>` is replaced by `7.3`. Tokens inside a parameter expression can be grouped with `{}`. For example, if you write `"<K>={R,12.3}, <B>=7.3"`, `<K>` is replaced by `R,12.3`.

Parameter expressions can also be used in the `*Include` command within the input file. For example:

example.inp
```
...
*Include, File=mat.inp, P="<E>=20E9, <DEN>=2300"
...
```

mat.inp
```
*Material, Type=IsoElasticity, Name=concrete
 <E>, 0.18, ,<DEN>
```

### 1.3.2 Advanced Usage

In the top-level input file (not those included via `*Include`),  the `*Parameter` command allows for more advanced parameter handling.

example.inp
```
...

*Parameter, Name=Concrete, "<E>=25E9, <nu>=0.16, <den>=2450", Default
*Parameter, Name=Steel, "<E>=200E9, <nu>=0.3, <den>=7850"

*Material, Type=IsoElasticity, Name=Wall
 <E>, <nu>, 0., <den>
...
```

`*Parameter` can be understood as a predefined parameter expression.  The name of a `*Parameter` expression must be unique and cannot be duplicated.  The `Default` option specifies the expression used when hfAnalyzer is run without the `-p` option.  Therefore, if multiple `*Parameter` statements exist, only one may use `Default`. Example command executions:


```
> hfAnalyzer example.inp
  -> The parameter expression with the Default attribute is applied (here: Concrete)
  -> The output file base name is example (e.g., example.hdb, ...)

> hfAnalyzer example.inp -p "Concrete"
  -> The parameter expression named "Concrete" is applied
  -> The output file base name is example-Concrete (e.g., example-Concrete.hdb, ...)

> hfAnalyzer example.inp -p "Steel"
  -> The parameter expression named "Steel" is applied
  -> The output file base name is example-Steel (e.g., example-Steel.hdb, ...)

> hfAnalyzer example.inp -p "<E>=20E9, <nu>=0.16, <den>=2300"
  -> The values of the parameter expression with the Default attribute (here: Concrete) are overridden. Without a Default, only the given expression is applied
  -> The output file base name is example-20E9-0.16-2300 (e.g., example-20E9-0.16-2300.hdb, ...)

> hfAnalyzer example.inp -p "Concrete:<E>=30E9"
  -> The parameter expression named "Concrete" is applied, but <E> is overridden with 30E9
  -> The output file base name is example-Concrete-30E9 (e.g., example-Concrete-30E9.hdb, ...)
```

When overriding a `*Parameter` expression, giving `-p` a key that the expression does not define causes an error.

A special placeholder `<PARAMETER>` can also be used within the input file.

example.inp
```
...

*Parameter, Name=Concrete, "<E>=25E9, <nu>=0.16, <den>=2450", Default
*Parameter, Name=Steel, "<E>=200E9, <nu>=0.3, <den>=7850"

*Material, Type=IsoElasticity, Name=Wall
 <E>, <nu>, 0., <den>
...

*Step, Type=Static, Name=SelfWeight
...
*Print, File=<DB>-<PARAMETER>-<STEP>.prn
...
```


Here, `<DB>` represents the input file name without its extension, `<PARAMETER>` represents the name of the parameter expression, and `<STEP>` represents the current analysis step name.  If the analysis is run with the Default parameter expression, the generated print file will be named `example-Concrete-SelfWeight.prn`.

Note that even when the Default parameter expression is used (i.e., when `-p` is not specified), `<PARAMETER>` is still replaced accordingly.


```
> hfAnalyzer example.inp
  → The Default parameter expression is applied (here: Concrete)
  → The output file base name is example (e.g., example.hdb, ...), but
  → The print file name is example-Concrete-SelfWeight.prn

> hfAnalyzer example.inp -p "Concrete"
  → The parameter expression named "Concrete" is applied
  → The output file base name is example-Concrete (e.g., example-Concrete.hdb, ...)
  → The print file name is example-Concrete-SelfWeight.prn

> hfAnalyzer example.inp -p "Steel"
  → The parameter expression named "Steel" is applied
  → The output file base name is example-Steel (e.g., example-Steel.hdb, ...)
  → The print file name is example-Steel-SelfWeight.prn
```


When running hfAnalyzer, the output file name can also be overridden using the `-o` option.
The following examples show how the output file name can be redefined:


```
> hfAnalyzer example.inp -o output -p "<C>=I, <K>=12.3, <P>=7"
  → output.hdb, ...
> hfAnalyzer example.inp -o "output-<PARAMETER>" -p "WT"
  → output-WT.hdb, ...
> hfAnalyzer example.inp -o "output-<PARAMETER>-<K>" -p "WT:<K>=12.3"
  → output-WT-12.3.hdb, ...
> hfAnalyzer example.inp -o "output-<K>" -p "WT:<K>=12.3"
  → output-12.3.hdb, ...
```


## 1.4 Unit System

In Hyfeast, the use of a unit system is optional, and when needed it can be specified through the `*Environment, Type=UnitSystem` command. Once a unit system is assigned, tools such as hfStudio can convert the model unit system in a batch, and objects that carry their own local unit systems can be integrated more easily. The following are the related general rules.

- The default unit system in Hyfeast is the global UnitSystem defined by `*Environment, Type=UnitSystem`.
- Some commands or section inputs support their own local UnitSystem or localUnitSystem. Typical examples are listed below.
- [`*Function`](8-Function.html) with `UnitSystem=...`
- [`*Section, Type=Beam`](4-Element-Specification/4.2-Beam.html) with `ShearY|ShearZ|Torsion, material, localUnitSystem`
- [`*Section, Type=MCK`](4-Element-Specification/4.9-MCK.html) with `localUnitSystem`
- [`*Section, Type=MovingSpring`](4-Element-Specification/4.10-MovingSpring.html) with `localUnitSystem`
- [`*Section, Type=Interface`](4-Element-Specification/4.11-Interface.html) with `localUnitSystem`
- When a local UnitSystem is specified and a global UnitSystem is currently available, the input is interpreted through the local-to-global relationship. The exact internal conversion depends on the physical quantity handled by each command.
- When a local UnitSystem is specified but no global UnitSystem is currently defined, the value is preserved as local metadata and does not cause an input-time error.
- When no local UnitSystem is specified, the input follows the current global UnitSystem when one exists.
- Time values in `*Step` are classified on the `*Step` [page](14-Step.html#time-interpretation). `Static, Standard/Arclength` uses pseudo-time and is independent of the global `UnitSystem`; `Dynamic` uses physical time in the global `UnitSystem` when one is defined; `Static, Quasi` and `Seepage, Transient` use physical time represented by `step-defined time`, whose unit is specified by `TUnit=tUnit` on the step data line. Standard `ConcreteTime` equations are day-based, and seepage permeability may use a separate material data-line `TUnit=tUnit`.
- When using a Design Code form such as KL-510, DB-24, DB-18, or DB-13.5 in `*Load, Type=LineMoving/SurfaceMoving`, a global UnitSystem defined through `*Environment, Type=UnitSystem` is required.
- When `*Section, Type=Beam` uses a section DB reference (`DB, item`), a global UnitSystem is required so DB units can be converted to model units. Numeric geometry data lines may still be read as raw values without a global UnitSystem.
- Content brought in by `*Include` and content imported by hfStudio through `File > Import File`, `File > From Clipboard`, and `Inp Text > Apply` are interpreted using the same local/global UnitSystem rule.
- Detailed field formats such as force-length, force-length-time, and force-length-time-temperature, as well as the exact scaling behavior, are defined in each command page.


## 1.5 DB Input

DB input lets users load standard section dimensions, material values, concrete function parameters, and time-history records by name instead of writing every value directly. It does not create a separate analysis object or a new command. It is written in the data lines of existing `*Cell`, `*Material`, and `*Function` commands. Here, DB means input helper database entries, separate from `.hdb` files and the `*HDB` command.

Hyfeast DB input has three main families: Section DB, Material DB, and TimeSignal DB source lines. Section DB loads standard section dimensions in `*Cell`. Material DB supplies material properties and recipes for `*Material`, and also supplies values used by concrete `*Function` input. TimeSignal DB source lines load earthquake or time-history records in `*Function, Type=TimeSignal`. Representative input locations are:

**Table 1.1** Database families and data-line formats

| DB family | Goal | Used in | Data-line form | Example |
|---|---|---|---|---|
| Section DB | Load standard steel section dimensions | `*Cell` | `DB, item` | `KSD3502-2022, H-198x99x4.5x7` |
| Material DB | Start material input from a material DB item | `*Material` | `material-db-item` | `KDS-2026-SD400` |
| Material DB | Create a concrete envelope function | `*Function` | Function-specific DB item data line | `KDS-2026-C30` |
| Material DB | Create a concrete time-dependent function | `*Function` | Function-specific DB item data line | `ACI209-1992-C4000` |
| TimeSignal DB | Load an earthquake/time-history record | `*Function, Type=TimeSignal` | `DB, record[, scale]` | `DB, elcentro_1940, 1.0` |

Section DB and Material DB values are used in the current model unit system, so define the global UnitSystem first with `*Environment, Type=UnitSystem`. TimeSignal DB source lines follow the unit and time-step information carried by each record; see the `*Function` [page](8-Function.html#813-function-typetimesignal) for details. Using a DB does not change the meaning of `Type=` in `*Cell`, `*Material`, or `*Function`. In a Section DB data line, `DB` in `DB, item` is not a literal keyword. It is an actual DB name such as `KSD3502-2022` or `AISC16`. In a TimeSignal source line, `DB` in `DB, record` is a literal keyword.

The next table lists representative DB names and item forms available from this Introduction. See each command page for detailed usage.

**Table 1.2** Database names and example records by application

| Area | DB or record | Item form | Used in | Example |
|---|---|---|---|---|
| KDS materials valid in 2026 | `KDS-2026` | `KDS-2026-C<fck>`, `KDS-2026-SS<grade>-t<thickness-range>`, `KDS-2026-SD<grade>...` | `*Material` elastic input, steel/rebar material input, concrete envelope `*Function` input | `KDS-2026-SD400` |
| ACI 318 concrete | `ACI318-2025` | `ACI318-2025-C<fck>` | `*Material` elastic input, concrete envelope `*Function` input | `ACI318-2025-C4000` |
| ACI 209 concrete time-dependent properties | `ACI209-1992` | `ACI209-1992-C<fc>` | Concrete time-dependent `*Function` input | `ACI209-1992-C4000` |
| EC2 concrete | `EC2-2004` | `EC2-2004-C<fck>` | `*Material` elastic input, concrete envelope `*Function` input | `EC2-2004-C30` |
| KS D 3502 steel sections | `KSD3502-2022` | `H-...`, `T-...`, `C-...`, `2C-...`, `L-...`, `2L-...` | `*Cell` section DB data line | `KSD3502-2022, H-198x99x4.5x7` |
| AISC Shapes Database | `AISC16` | `W...`, `M...`, `S...`, `HP...`, `WT...`, `MT...`, `ST...`, `C...`, `MC...`, `L...`, `2L...`, `HSS...`, `Pipe...` | `*Cell` section DB data line | `AISC16, W14X90` |
| TimeSignal DB record | `elcentro_1940`, `taft_1952`, `RSN765_LOMAP_...`, etc. | Record name | `*Function, Type=TimeSignal` source line | `DB, elcentro_1940, 1.0` |

The following example shows a minimal flow: define the unit system first, then load a section, a material, a concrete function, and a time-history record from DB input.

```inp
*Environment, Type=UnitSystem
 kN-mm-s-K

*Material, Type=IsoElasticity, Name=Steel
 KDS-2026-SS275-t40

*Section, Type=Beam, Name=SteelSection
*Cell, Type=H, Mat=Steel
 KSD3502-2022, H-198x99x4.5x7

*Function, Type=ParabolaCEnv, Name=ConcComp
 KDS-2026-C30, 0.85

*Function, Type=TimeSignal, Name=EQ
 auto, auto
 DB, elcentro_1940, 1.0
```
