# 4 Automation { #automation }

The same review scene often has to be reproduced for many models or at many points in time. This tutorial operates a running hfStudio from the command line through remote control (IPC), and bundles the command sequence into a script file for reuse.

The prerequisite is the result file `frame.hdb` from [tutorial 1](1-Getting-Started.html). If needed, copy `Examples/Tutorials/1-Getting-Started/frame.inp` from the installation folder to your working folder `D:\Work`, then run the following in a [CLI shell](../hfAnalyzer/3.1-Running.html#open-cli-shell).

```bat
cd /d D:\Work
hfAnalyzer frame.inp
```

This tutorial writes file paths as full paths under the working folder `D:\Work`. Relative paths are resolved from the folder where the command runs.

## 4.1 Check the target instance { #target }

Remote commands are delivered to a running hfStudio instance. Start hfStudio first, then check which instances are up.

```powershell
hfStudio --remote list
```

With a single instance, commands go to it automatically. With several, set the default target.

```powershell
hfStudio --remote target set <id>
```

## 4.2 GUI operations as commands { #commands }

The manual operations from "[Check the results](1-Getting-Started.html#post)" in [tutorial 1](1-Getting-Started.html) translate one-to-one into commands.

```powershell
hfStudio --remote open D:\Work\frame.hdb
hfStudio --remote post-step Case3
hfStudio --remote post-frame 2
hfStudio --remote post-plot contour on
hfStudio --remote post-scalar D.MAG
hfStudio --remote post-plot deformed on
hfStudio --remote post-display scalarbar on
hfStudio --remote camera fit
```

One thing to watch: `post-step` moves to the first frame of the step — the state before the load is applied. To see results, move to a result frame with `post-frame`. `Case3` has two frames, so `post-frame 2` is the last one.

## 4.3 Bundle into a script { #script }

Writing the same sequence into a file lets you run it in one go. The file contains only the command bodies; `--remote` and target selection stay outside, on the calling side.

Copy `Examples/Tutorials/4-Automation/frame-review.ipc.txt` to `D:\Work`. It contains the following commands.

```txt
open D:\Work\frame.hdb
post-step Case3
post-frame 2
post-plot contour on
post-scalar D.MAG
post-plot deformed on
post-display scalarbar on
camera fit
write-scene D:\Work\frame-review.png
```

Run:

```powershell
hfStudio --remote script D:\Work\frame-review.ipc.txt
```

The final `write-scene` saves the current scene to an image file. A script runs top to bottom and stops at the first failing line, so put the commands that build the scene first and the capture/save commands last.

## 4.4 Save the work history as a script { #script-save }

The other way around, the history of work already done — through the GUI or through commands — can be saved to a file.

```powershell
hfStudio --remote script-save D:\Work\last-session.ipc.txt
```

The commands executed in the current session are saved as a re-runnable script. Delete the unnecessary lines and you have a reusable script like the one in [section 4.3](#script).

The full set of remote-control commands and rules is organized in the [Remote Control manual](../Remote-Control/1-Basics.html).

In the next tutorial, [5 Analysis with an AI Agent](5-AI-Agents.html), you ask an AI agent to do the same work in plain language.
