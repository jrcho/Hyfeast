# 1 Getting Started

This tutorial runs the basic Hyfeast workflow from start to finish with one prepared example model: import the model, turn the view, select and hide objects, run the analysis, and check the results on screen. Building a model yourself is covered in the [next tutorial](2-Beam-Cantilever.html).

The example is `Examples/Tutorials/1-Getting-Started/frame.inp`, a small 3D frame whose columns and girders are beam elements and whose roof is shell elements. Four analysis steps are defined. The input also has a postprocessing step `Case2MinMax` that collects the `Case2` results, and it appears in the result Step list as well.

**Table T.1.1** Steps in the frame-model tutorial

| Step | Content |
|---|---|
| `FrqStep` | Natural frequency analysis |
| `Case1` | Horizontal point load |
| `Case2` | Horizontal distributed load |
| `Case3` | Roof self-weight |

## 1.1 Import the model { #import }

Press **File > Import from File** ![file toolbar](../../Tutorials/media/file-toolbar.png){ .inline-img } and open `Examples/Tutorials/1-Getting-Started/frame.inp` with the file type `Hyfeast` (`*.inp`).

When the model appears in the Render View, you are in preprocessing mode.

![frame model imported into hfStudio](../../Tutorials/media/hfstudio-basics-frame-program-shot.png)
**Figure T.1.1** frame model imported into hfStudio

## 1.2 Screen layout { #layout }

The hfStudio window has five areas.

**Table T.1.2** Locations and functions of the hfStudio workspace panels

| Area | Where | What it does |
|---|---|---|
| Model Tree | Left | Lists the nodes, elements, loads, constraints and other objects of the model by kind. Its checkboxes show or hide each item. |
| Render View | Center | Shows the model and results in 3D. Operate the view and select objects here with the mouse. |
| Commands | Right | Panel for definition and editing commands and postprocessing settings |
| Selection | Right | Panel for the selection combination (Selection Mode) and the selection contents |
| Output Window | Bottom | Shows import, analysis and error messages. |

If a panel is closed or a toolbar is missing, turn it back on from the **View** menu. Each area is described in [hfStudio Overview](../hfStudio/2.1-Overview.html#main-screen-areas).

## 1.3 Operate the view { #view }

In the Render View you can change the viewpoint with the mouse at any time. There is no mode to switch, even while a select tool is on or points are being picked.

**Table T.1.3** Mouse inputs for view operations

| Action | Mouse |
|---|---|
| Rotate | Drag with the middle button |
| Pan | Drag with Ctrl + middle button |
| Zoom | Roll the wheel, or drag up and down with Shift + middle button |

- Rotation turns about the center of the screen. To rotate about a part of the model, first pan that part to the center with Ctrl + middle button.
- The left button is for selection and point picking; it does not rotate the view.
- On a trackpad without a middle button, use Alt + left button instead of the middle button: drag with Alt to rotate, add Ctrl to pan, add Shift to zoom. A two-finger scroll also zooms.

Rotate the frame model with the middle button and look at the columns and the roof from several directions. Pan one roof corner to the center with Ctrl + middle button and zoom in with the wheel.

Preset viewpoints are in the **Display > View** submenu and on the Display toolbar.

- **Fit**: fits the whole model to the screen. Press it first when the model is lost.
- **IsoZ**: default isometric view
- **+X / −X / +Y / −Y / +Z / −Z**: looks straight along that axis. +Z looks down on the roof.
- **Zoom to Box**: zooms to a rectangle dragged on the screen. Press Esc while dragging to cancel.
- **Set User View / User1–User3**: stores the current viewpoint and brings it back later.

Change how the model is drawn from the Display menu.

- **Display > Representation > Shaded / Wireframe / Transparency**: toggles shaded faces, mesh lines and transparency.
- **Display > Parallel Projection**: switches between perspective and parallel projection.
- **Display > Display Control > Display Grid**: toggles the floor grid. **Display Node Label** and **Display Element Label** in the same menu show the numbers.

Details are in [View and Display](../hfStudio/2.3-View-and-Display.html).

## 1.4 Select { #select }

A selection decides what the next command (delete, create a set, assign a property, hide, and so on) acts on. Selecting does not change the model.

Turn on a select tool on the Selection toolbar.

**Table T.1.4** Selection tools and their targets

| Tool | Selects |
|---|---|
| ![Select Node](../../Tutorials/media/select-node.svg){ .inline-img } Select Node | nodes |
| ![Select Element](../../Tutorials/media/select-element.svg){ .inline-img } Select Element | elements |
| ![Select Face](../../Tutorials/media/select-face.svg){ .inline-img } Select Face | element faces |
| ![Select Edge](../../Tutorials/media/select-edge.svg){ .inline-img } Select Edge | element edges |

1. Turn on **Select Element**.
2. Move the mouse over the model without pressing a button. The outline of the element that a click would select is drawn in orange.
3. Click one roof element. The selected element is highlighted.
4. Click another element with **Shift** held to add it to the selection, or with **Ctrl** held to remove it.
5. Drag a rectangle starting from an empty spot. While you drag, the elements it would select are outlined in orange, and the drag direction decides what is selected.

**Table T.1.5** Rectangle selection results by drag direction

| Drag direction | Selected | Rectangle |
|---|---|---|
| Left to right | Only the elements visible on screen | Solid line |
| Right to left | All elements inside the rectangle, including those hidden behind others | Dashed line |

Drag over the same area in both directions and compare the results. Select Node works the same way. Select Face and Select Edge select only what is visible, whatever the drag direction.

- Shift and Ctrl work the same way while dragging a rectangle.
- Pressing Esc while dragging a rectangle cancels the drag. Esc at other times does not clear the selection.
- To clear the whole selection, choose **Selection > Reset Selection > All**.
- **Selection Mode** in the Selection panel on the right can make every new selection add to or subtract from the existing one. The initial **Current** replaces it.

Details are in [Selection and Visibility](../hfStudio/2.4-Selection-and-Visibility.html).

## 1.5 Show and hide { #visibility }

To see inside, hide the parts in front. Hiding does not change the model; it changes only the display of that Render View.

1. Select the roof elements with Select Element.
2. Right-click the Render View and choose **Hide Node/Element Selection**. The roof disappears and the selection is cleared.
3. To show it again, check the **Element** item in the Model Tree.

- **Show Node/Element Selection Only** keeps only the selection and hides everything else.
- The Model Tree checkboxes show or hide items one by one. An item that is only partly visible has a partly filled checkbox.
- The same commands are in the **Selection > Show/Hide** menu.

## 1.6 Other basic operations { #basics }

- **Right-click menu**: right-clicking the Render View shows the commands that apply to the current selection: show and hide, display style, and measurement tools. In preprocessing mode it also has Nodeset and Elementset creation, Assign/Clear to Selected and delete.
- **Measure**: choose **Display > Tool > Distance Tool** and click two points to show a distance, or **Angle Tool** and click three points to show an angle. Press Esc while placing the points to cancel that measurement. **Clear Tools** removes the measurements.
- **Undo**: model edits in preprocessing mode are undone and redone with **Model > Undo / Redo**.
- **Esc**: cancels one step of the current view operation (rectangle drag, measurement, point picking). With nothing in progress it does nothing.

## 1.7 Run the analysis { #run }

Analysis runs only after the model is saved to a file.

1. Save it to a working folder with **File > Save As** (for example `D:\Work\frame.hdb`).
2. Press **Analysis > Run Analysis**.

Progress appears in the **Analysis Monitor** window and in the Console tab of the **Output Window** at the bottom of the screen; error messages also appear in the Console tab. When the analysis finishes, the screen switches to postprocessing mode automatically.

![Output Window showing analysis progress](../../hfStudio/media/hfstudio-output-window.png)
**Figure T.1.2** Output Window showing analysis progress

## 1.8 Check the results { #post }

In postprocessing mode, use the **Results** menu and toolbar and the Commands panel on the right. Build a result view in two stages: first choose the result location (step and frame), then choose how to display it.

1. Pick `Case3` in the Step combobox of the Commands panel. Picking a step moves to its first frame, before the load is applied.
2. Press **Results > Play > Last** to move to the last frame.
3. Turn on **Results > Contour**.
4. Expand the field selection area with the `+` button next to **Field** in the panel, choose `D` and `MAG` (the displacement magnitude `D.MAG`) under Scalar, and press **Apply Field**.
5. Turn on **Results > Deformed**. The contour overlays the deformed shape.
6. Turn on **Bar** in the panel to read color against value.

![Contour and deformed shape of Case3](../../Tutorials/media/getting-started-frame-result.png)
**Figure T.1.3** Contour and deformed shape of Case3

If the middle of the roof sags downward and the result information shows a Maximum of about 0.0064, you have done it correctly.

## 1.9 Analyze from the command line, then open just the result { #cli }

Instead of running the analysis inside hfStudio, you can analyze with hfAnalyzer on the command line first and open only the result in hfStudio. Copy `Examples/Tutorials/1-Getting-Started/frame.inp` from the installation folder to your working folder `D:\Work`, open a [CLI shell](../hfAnalyzer/3.1-Running.html#open-cli-shell), then run the following.

```bat
cd /d D:\Work
hfAnalyzer frame.inp
```

The result file `frame.hdb` is created in the working folder. Open it with **File > Open** to enter postprocessing mode directly; checking results works exactly as in [section 1.8](#post).

Separating analysis from postprocessing helps with long-running models or when processing many models at once. This approach returns in [4 Automation](4-Automation.html).

In the next tutorial, [2 Beam Cantilever](2-Beam-Cantilever.html), you read the input file of a small model line by line, analyze it, and compare the results with hand calculations.
