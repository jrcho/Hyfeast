# Getting Started

Hyfeast is free finite element analysis (FEA) software for Windows developed by the Korea Institute of Civil Engineering and Building Technology (KICT). Use beam, shell, and solid elements to model structures, run nonlinear or seismic response analyses, and inspect the results. The package includes four programs for structural analysis, section analysis, and 2D modeling.

- **hfStudio** — Build and edit finite element models in the GUI. Run analyses and inspect deformed shapes, contours, and graphs. Use remote control to automate repeated tasks.
- **hfAnalyzer** — Solve `.inp` models from the command line and generate logs, text output, and a result database (`.hdb`).
- **hf2DStudio** — Create section and 2D geometry in the GUI and inspect charts, contours, and section properties. Remote control is also available.
- **hfSectAnalyzer** — Read section input files from the command line to calculate section properties and run section analyses.

## Installation and First Run { #distribution-folder }

{: #installation-folder-and-first-run }

Extract the downloaded `Hyfeast-<version>.zip` to a location of your choice. The folder containing `Bin`, `Examples`, and `HyfeastCmd.bat` is the **installation folder**. This Help uses `D:\Apps\Hyfeast-v1.0.0` as its example installation folder.

Absolute path examples in Help use this installation folder. Replace the drive, parent folder, and version name with your actual extraction location. Relative paths such as `Bin/...` and `Examples/...` are based on the installation folder. Choose a separate **working folder** for models and results; the examples use `D:\Work`.

**Table 1** Key paths in the installation folder

| Path inside the installation folder | Content |
|---|---|
| `HyfeastCmd.bat` | Sets up the execution environment and opens a command prompt |
| `install.bat` | Registers Start menu shortcuts and commands such as `hfAnalyzer` for the current user (optional) |
| `uninstall.bat` | Removes the shortcuts and commands registered by `install.bat` and resets the hfStudio and hf2DStudio settings |
| `Bin/` | Hyfeast executables and required DLLs |
| `Bin/help/index.html` | Offline Help |
| `Bin/mcp/hyfeast-mcp.exe` | MCP server for connecting AI agents |
| `Bin/tools/` | Databases and supporting tools |
| `Examples/` | Example inputs and instructions. The `Result/` folders contain baseline results for comparison |
| `Examples/deleteAll.bat` | Double-click to reset the examples for a fresh run. It removes run outputs and temporary files while preserving the supplied inputs and `Result/` folders. To restore an input you edited, copy the original from the release ZIP |
| `README.md`, `README.ko.md` | Installation, registration, and removal instructions |
| `LICENSE.txt` | Terms of use and third-party library licenses |

Hyfeast runs on 64-bit Windows 10 or later. Run `install.bat` once to register the programs at their current location in the Start menu and as commands. In a newly opened command prompt or PowerShell window, commands such as `hfAnalyzer` are then available from any working folder. For registration, removal and using several versions, follow the README. To use the programs without registering commands, double-click `HyfeastCmd.bat` in the installation folder. In the command prompt that opens, start `hfStudio` or `hf2DStudio`, or move to your working folder to run `hfAnalyzer` or `hfSectAnalyzer`. For example:

```bat
cd /d D:\Work
hfAnalyzer frame.inp
```

~~~~{admonition} Notepad++ Plugin
:class: note
:name: notepadpp

To highlight commands and fold command blocks while writing `.inp` files, use the **Notepad++** text editor with the Hyfeast plugin. Install x64 Notepad++ for Windows, close the editor, then run `Bin/tools/notepad++/install-notepadpp.bat` from the Hyfeast installation folder to install the plugin. Reopen Notepad++. Syntax highlighting and block folding turn on automatically for `.inp` files associated with Normal Text. If another language is active, select **Language → Hyfeast**. Select the same menu item again to turn these features off for the current document.

```text
*Element, Type=S4F
 27, 18, 7, 6, 17, S=roof   # roof element
```

`*Element` appears in bold blue, the option name `Type` in teal, and its value `S4F` in purple. On the data line, only the `S` in `S=roof` is teal. The numbers, commas, equals sign, and `roof` use the theme’s normal text colour (black in the default light theme). A `#` outside double quotes starts a grey italic comment that extends to the end of the line.

- **Fold or unfold one block.** Click `−` or `+` beside a keyword that has content to fold. Folding `*Step` also hides child commands such as `*Activate` and `*Output`. The same applies to `*Section, Type=Beam` and its `*Cell` commands. With the parent expanded, you can fold a child on its own.
- **Fold or unfold all blocks.** The default shortcuts are `Alt+0` to fold all and `Alt+Shift+0` to unfold all. They work from any first keyword in an existing input file. Blank lines between blocks at the same depth and at the end of the file remain visible. Blank lines within the data fold with their block.

To remove the plugin, close Notepad++ and run `Bin/tools/notepad++/uninstall-notepadpp.bat`. This removes the plugin DLL if it matches this release.
~~~~

~~~~{admonition} VS Code Extension
:class: note
:name: vscode

Install Visual Studio Code for Windows, then double-click `Bin/tools/vscode/install-vscode.bat` in the Hyfeast installation folder. Open an `.inp` file in VS Code and look for **HYFEAST Input** in the lower-right corner. If another language is shown, click its name and select **HYFEAST Input**.

The current colour theme highlights commands, options, values, numbers, strings and comments. Use the folding arrow beside a line number to collapse an entire `*Step` or just the data under `*Output`. The same applies to `*Section, Type=Beam` and its `*Cell` commands. Press `Ctrl+K` then `Ctrl+0` to fold all blocks, or `Ctrl+K` then `Ctrl+J` to unfold them.

To remove the extension, run `Bin/tools/vscode/uninstall-vscode.bat`.
~~~~

## Tutorials and Guides by Task { #where-to-start }

See [FE Tools](Finite-Element-Analysis/1-Overview.html) for the hfStudio and hfAnalyzer guides.

{: #common-workflows }

For guided examples of GUI analysis, input-file analysis, and section modelling, see [Common Workflows in Tutorials](Tutorials/Overview.html#common-workflows).

**Table 2** Tutorials and reference pages by task

| What you want to do | Where to look first |
|---|---|
| Learn the overall workflow with a prepared model | [Tutorial 1. Getting Started](Tutorials/1-Getting-Started.html) |
| Read and write input files (`.inp`) | [Tutorial 2. Beam Cantilever](Tutorials/2-Beam-Cantilever.html), [FE Commands](FE-Commands/1-Introduction.html) |
| Automate repeated work with commands | [Tutorial 4. Automation](Tutorials/4-Automation.html), [Tutorial 5. AI Agents](Tutorials/5-AI-Agents.html) |
| Continue an analysis from saved states | [Tutorial 6. Restart](Tutorials/6-Restart.html) |
| Bring in models from other programs | [Tutorial 7. Importing External Models](Tutorials/7-Import.html) |
| Calculate sections | [Section Tools overview](2D-Section-Tools/1-Overview.html), [Section Examples](2D-Section-Tools/4-Examples.html) |

## Input and Output Files { #key-files }

- `.inp` — finite-element model and analysis definition
- `.hdb` — database holding the internal input model, analysis results, and Restart saved states. Open it in hfStudio for postprocessing; it is also used to continue the remaining analysis
- `.log` — run log with progress and error messages
- `.prn` — text results requested with `*Print`. The input defines the file name

For all files produced by a finite-element analysis, see [Files and Results](hfAnalyzer/3.2-Files-and-Results.html). For section/2D modeling inputs and outputs, see [Section Tools/2D Modeling](2D-Section-Tools/1-Overview.html); for the run command, see [hfSectAnalyzer](2D-Section-Tools/3.1-Help.html); for exact command syntax, see [Section Commands](2D-Section-Tools/3.2-Commands.html).

## Introductory and How-To Videos { #videos }

The videos below are old, but they are still useful for learning the overall workflow and basic usage of Hyfeast.

:fontawesome-brands-youtube:{ style="color: #EE0F0F" }
__[Introduction of Hyfeast]__ A short introduction to what Hyfeast is and where it is used.

  [Introduction of Hyfeast]: https://www.youtube.com/watch?v=7sJbNVthIs4

:fontawesome-brands-youtube:{ style="color: #EE0F0F" }
__[Hyfeast install and run]__ Learn how to install Hyfeast and run it for the first time.

  [Hyfeast install and run]: https://www.youtube.com/watch?v=mlWVU1nYkrk

:fontawesome-brands-youtube:{ style="color: #EE0F0F" }
__[hfVisualizer Basic 1]__ Learn the basic workflow of hfStudio (`hfVisualizer` was the old name of hfStudio).

  [hfVisualizer Basic 1]: https://www.youtube.com/watch?v=-Pmme4onx88

:fontawesome-brands-youtube:{ style="color: #EE0F0F" }
__[hfVisualizer Basic 2]__ Learn additional hfStudio usage patterns (`hfVisualizer` was the old name of hfStudio).

  [hfVisualizer Basic 2]: https://www.youtube.com/watch?v=xZowyVYSHn0

:fontawesome-brands-youtube:{ style="color: #EE0F0F" }
__[Introduction to the Section Programs]__ Learn the basic usage of hf2DStudio and hfSectAnalyzer.

  [Introduction to the Section Programs]: https://www.youtube.com/watch?v=qbte-KY5QNk&t=522s
