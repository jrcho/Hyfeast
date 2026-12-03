# 5 Analysis with an AI Agent { #ai-agents }

In [4 Automation](4-Automation.html) you drove hfStudio by writing Remote Control commands yourself. In this tutorial you ask an AI agent to do the same work in plain language. You analyze the model from [2 Beam Cantilever](2-Beam-Cantilever.html), save a result image, compare result values with the theory, and keep the work as a script.

You need:

- An AI agent (Claude, Codex, etc.) with the HYFEAST MCP server registered as described in [AI Agents 1. Connection](../AI-Agents/1-Connection.html)
- A running hfStudio. Start `hfStudio` from the command prompt opened by `HyfeastCmd.bat` in the installation folder. The agent does not start or close the program.

The examples assume the [installation folder](../index.html#distribution-folder) is `D:\Apps\Hyfeast-v1.0.0` and the work folder is `D:\Work`. Replace the paths with your own. The "Tools" line in each section is the order in which the agent calls tools; it can differ slightly between agents.

The sample requests below are available in `Examples/Tutorials/5-AI-Agents/requests.en.txt`.

## 5.1 Run the analysis { #run }

```text
With HYFEAST, import D:\Apps\Hyfeast-v1.0.0\Examples\Tutorials\2-Beam-Cantilever\tutorial-beam-cantilever.inp,
save it as D:\Work\cantilever.hdb and run the analysis.
```

- Tools: `hyfeast_import_model` → `hyfeast_save_model` → `hyfeast_run_analysis`
- Result: `cantilever.hdb` and `.log` appear in the work folder and hfStudio switches to postprocessing mode.

An `.inp` file is imported, not opened. The analysis runs on the saved `.hdb`, so the agent saves first. "With HYFEAST" at the start of the request makes the agent use the HYFEAST tools.

## 5.2 Save a result image { #picture }

```text
Show the D.MAG contour and the deformed shape (scale 500) of the Service step with the scalar bar
and min/max tags. Turn the grid off, view in the +y direction and save the image as D:\Work\cantilever.png.
```

- Tools: `hyfeast_show_result` → `hyfeast_set_view_display` → `hyfeast_capture_scene`
- Result: the last frame of the Service step is shown and saved as an image.

![Cantilever result image saved by the AI agent](../../Tutorials/media/ai-agents-cantilever.png)
**Figure T.5.1** Cantilever result image saved by the AI agent

The deflection is only 0.46 mm, very small compared with the beam length, so the deformation scale is set to 500. A view name is the viewing direction, so `+y` shows the beam from the side. The maximum tag shows 0.0004608 m at node 9 (the free end).

## 5.3 Check result values { #values }

You can also check the result as numbers instead of a picture.

```text
In the Service step, read the Z displacement of node 9 and the Z reaction and Y-axis moment reaction of node 1.
```

- Tools: `hyfeast_get_result_data`
- Result: the values for each frame. The last frame (LF=1) values next to the theory values from [Tutorial 2](2-Beam-Cantilever.html#post):

**Table T.5.1** Cantilever results read by the agent and their theoretical values

| Item | Value read by the agent | Theory |
|---|---|---|
| Free-end deflection (node 9, Z) | -0.4608 mm | $wL^4/8EI$ = 0.4608 mm |
| Fixed-end vertical reaction (node 1, Z) | 43.2 kN | $wL$ = 43.2 kN |
| Fixed-end moment (node 1, RY) | -51.84 kN·m | $wL^2/2$ = 51.84 kN·m |

To keep the values in a file, add "also save them to D:\Work\cantilever.csv".

## 5.4 Keep the work as a script { #script }

```text
Save what has been done in hfStudio so far to D:\Work\cantilever.ipc.txt.
```

- Tools: `hyfeast_save_script`
- Result: the Remote Control commands run in this session are saved one per line.

The saved file has the same format as the script in [4 Automation](4-Automation.html#script). Run as is, however, it stops partway. In a script, `run-analysis` only starts the analysis and does not wait for it to finish, so the next postprocessing command runs before the results are loaded. The agent waits for the analysis to finish, so it does not have this problem.

To repeat only the result review without the agent, edit the file as follows.

1. Delete the `import`, `save` and `run-analysis` lines. Query lines such as `post-step get` can be deleted too.
2. Add a line that opens the result file at the top: `open D:\Work\cantilever.hdb`.
3. Run it:

```powershell
hfStudio --remote script D:\Work\cantilever.ipc.txt
```

The image and CSV lines in the script overwrite files of the same name without asking. Rename the files to keep earlier ones.

More request examples, the tool list and common errors are in [AI Agents 2. Examples](../AI-Agents/2-Examples.html).
