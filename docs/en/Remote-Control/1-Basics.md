# 1. Basics { #remote-control-basics }

The CLI interface for automating hfStudio and hf2DStudio. Use it to control an already running viewer, automate repetitive GUI actions, package command sequences as scripts, or run batch jobs without modal dialogs. If you are still learning the GUI, start with [hfStudio Help](../hfStudio/2.1-Overview.html) or [hf2DStudio Help](../2D-Section-Tools/hf2DStudio/2.1-Overview.html).

## 1.1 Command form { #command-form }

```bash
hfStudio --remote [--target <id>] [--timeout-ms <ms>] <command> [args]
hf2DStudio --remote [--target <id>] [--timeout-ms <ms>] <command> [args]
```

- Run these from a [command prompt opened with `HyfeastCmd.bat`](../hfAnalyzer/3.1-Running.html#open-cli-shell). There, `hfStudio` and `hf2DStudio` run the `.com` files in the `Bin` folder. `--remote` does not work with the `.exe` files, so do not name `hfStudio.exe` directly.
- The recommended `<id>` is the full `uuid` shown by `list`. A leading part of the uuid or the server name is also accepted.
- `--timeout-ms` is how long the CLI waits for a reply; the default is `5000`. When it is exceeded, the CLI ends with exit code `5`, but the application may keep working. Give a generous value for `open` or `import` of a large model and for long `script` runs.
- `hfStudio --remote --help` lists the commands, and `hfStudio --remote --help <command>` shows the syntax of one command.

## 1.2 Quick start { #quick-start }

1. Launch the application normally.
2. Run `list` or `status` to find your instance.
3. Use `target set <id>` to keep working against the same instance.
4. Run the command you need.
5. Use `script-save` or export when you want repeatable history.

## 1.3 Shared rules { #shared-rules }

- **Target selection**: with no `--target`, the saved default is used. With no default and exactly one running instance, that instance is auto-selected; ambiguity fails instead of guessing. If the window of the saved default has closed, the command fails rather than moving to another instance; fix it with `target clear` or `target set <id>`.
- **Paths and quoting**: absolute paths are used as-is; relative paths resolve from the CLI working directory, except that relative paths inside an hf2DStudio script resolve from the folder of the script file; arguments containing spaces need double quotes.
- **Values starting with `-`**: hfStudio reads a value starting with `-` as an option and reports `Unknown option`. Put `--` after the options and write the values after it (for example `hfStudio --remote renumber -- selected-nodes 1001 +X -Y +Z`).
- **Non-interactive**: any GUI action that would require modal input fails instead of prompting.
- **Unattended runs**: start the application with the `--no-crash-dialog` option, and a crash notice goes to stderr instead of a window and the application ends at once, so it does not sit waiting for someone to close it ([Crash Recovery and Bug Reports](../hfStudio/2.9-Bug-Reports.html#crash-recovery)).
- **Scripts and runtime files**: one command tail per script line, no `--remote` or `--target` inside the script. Runtime files (history, replay/backup files) live under the current workspace root's `.hyfeast/`; old files are cleaned automatically.
- **Exit codes**: success `0`, usage error or command failure `2`, target failure `3`, connection failure `4`, timeout `5`. When the application rejects a command, the CLI prints one line in the form `ERROR[CODE]: message`. When an hfStudio definition command (`material`, `section`, `load`, `nset` and others) rejects its content, the `APPLY_FAILED` message ends with the input error (for example `Failed to apply section definition: Invalid cell material ...*Cell, Type=H, Mat=Stee`).

## 1.4 Workspace root and runtime files { #workspace-root-runtime-files }

`hfStudio` and `hf2DStudio` store IPC history, replay input, and backup files under `.hyfeast/` in the workspace root. The folder is created when the first such file is written. When the workspace root changes, the IPC history moves to the new folder and the previous `.hyfeast/` is removed if it is empty. Target metadata used to find running instances is stored in `%LOCALAPPDATA%\Hyfeast\ipc-runtime\instances\`, independent of the workspace root.

The workspace root is selected in this order:

1. If a model file is passed at startup, use that file's directory.
2. If a `.hdb` or `.hf2d` file is opened from the GUI or Remote Control, switch to that file's directory.
3. If an `.inp` file is imported into an empty `hfStudio` model, use that `.inp` file's directory until the model is saved.
4. If `Save As` creates a `.hdb` or `.hf2d` file, switch to the saved file's directory.
5. Export paths, write-scene paths, and script file paths do not change the workspace root.
6. An Untitled session with no file keeps the current workspace root. When the application starts without a file, the startup working directory (the current folder at launch) is the workspace root, so IPC history and backups written before the first save go to `.hyfeast/` in that folder.

When Remote Batch launches a new `hfStudio` or `hf2DStudio` instance, it passes the current workspace root as the startup working directory.

## 1.5 Detailed references { #detailed-references }

- [hfStudio Remote Control Overview](../Remote-Control/hfStudio/2.1-Overview.html)
- [hf2DStudio Remote Control Overview](../Remote-Control/hf2DStudio/3.2-Overview.html)
