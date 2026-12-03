# 8 ParaView Result Animation { #paraview-animation }

This tutorial exports saved dynamic results as VTU/PVD and plays the changing deformation and stress in ParaView. hfStudio is not needed after creating the HDB. The procedure was checked with ParaView 6.2.0.

## 8.1 Prepare the example { #prepare }

Copy `Examples/Tutorials/8-ParaView-Animation/tutorial-paraview-animation.inp` from the installation folder to a separate working folder, `D:\Work\ParaView`. Install ParaView and open a Command Prompt (cmd.exe) as described in [CLI shell](../hfAnalyzer/3.1-Running.html#open-cli-shell). Run the following commands in that shell from the working folder containing the copied example.

```bat
cd /d D:\Work\ParaView
```

The example is a steel cantilever, 4 m long and 0.2 m wide and deep. One end is fixed, and sinusoidal pressure acts on the top surface.

**Table T.8.1** Cantilever analysis conditions for the ParaView animation

| Item | Value |
|---|---|
| Mesh | `C3D8`, uniform 50×50×50 mm elements; 80×4×4 divisions along length, width and depth; 1,280 elements and 2,025 nodes |
| Material | Elastic modulus 210 GPa, Poisson ratio 0.3, density 7850 kg/m³ |
| Unit system | `N-m-s-K` |
| Pressure | Amplitude 30 kPa, frequency 2 Hz |
| Step | `Oscillation`, Dynamic, Newmark integration |
| Saved results | 0–2 s at 0.01 s intervals; 201 frames including the initial state |

In the load function, x is analysis time in seconds. The pressure changes sign, so the free end moves up and down. The analysis calculates a dynamic response including mass and inertia.

```inp
*Function, Type=String, Name=PressureSignal
 sin(2*pi*2*x), 0, 2
*Load, Type=SurfaceDistributed, Name=OscillatingPressure, Func=PressureSignal
 Cantilever-PZ, Pressure, 30000
```

## 8.2 Analyze and export all frames { #export }

```bat
hfAnalyzer tutorial-paraview-animation.inp
hfAnalyzer -hdb-export-vtu tutorial-paraview-animation.hdb animation-vtu -step Oscillation -frames all -fields D,S
```

The first command creates the HDB. The second exports saved displacement `D` and stress `S`. In the input, `OutFreq=1` saves every increment. Export all these frames with `-frames all` to play the time history. Do not use `-frames last` for this exercise, because it exports only one frame.

The output is `animation-vtu` beside the HDB. If that folder already exists, export again under another name, such as `animation-vtu-2`, and use that name wherever `animation-vtu` appears in the remaining steps. Existing output folders are not overwritten automatically.

```text
animation-vtu/
  metadata.json
  step-0001/
    results.pvd
    frame-000001.vtu
    ...
    frame-000201.vtu
```

In `metadata.json`, check that the Step name is `Oscillation` and the progress unit is s. `results.pvd` associates each frame with its time. See [Exporting VTU/PVD results](../hfAnalyzer/3.1-Running.html#hdb-export-vtu) for options and supported results.

## 8.3 Open the time series in ParaView { #open }

1. Start ParaView and use **File > Open** to open `animation-vtu/step-0001/results.pvd`. Select the PVD rather than an individual `frame-*.vtu`.
2. Click **Apply** in Properties on the left. Use **Reset Camera** if the model is outside the view.
3. Select `results.pvd` in the Pipeline Browser and change the representation to **Surface With Edges** to see the mesh.
4. Check that the top Time control covers 0 to approximately 2, with frame indexes 0 through 200. Time is in seconds.

`frame-000001.vtu` is frame 0 at Time 0, and `frame-000201.vtu` is frame 200 at Time 2. File numbers start at 1, while ParaView frame indexes start at 0.

At this stage, the view shows the original geometry. Displacement is stored as a result array; apply the following filter to show the deformed shape.

## 8.4 Set deformation and colors { #warp }

1. Select `results.pvd` in the Pipeline Browser.
2. Press **Ctrl+Space** to search for a filter, then find and run **Warp By Vector**.
3. In Properties, select `D` for **Vectors**, set **Scale Factor** to 20, and click **Apply**.
4. In the top color selector, choose `D` and component **Z**. Use **Rescale Custom Range** to fix the range at -0.01 to 0.01. The color values are in m.
5. Rotate the model slightly so its length and bending in Z are both visible. First check the downward tip displacement near time 0.12.

Deformation scale 20 affects only the displayed geometry. The `D` values and color range remain actual displacements, without the factor of 20. The peak absolute displacement Z in this example is approximately 8.1 mm. The fixed end should remain still.

To overlay the original shape, also turn on the eye beside `results.pvd` in the Pipeline Browser, and display only the original as **Wireframe** with **Solid Color**. In the preview below, gray lines show the original shape and the colored shape shows deformation scaled by 20.

![](../../Tutorials/media/T.8.1.gif)
**Figure T.8.1** Dynamic Cantilever Animation in ParaView; Displacement Z and Deformation Scale 20

The preview uses every fourth frame from the 201 saved frames. ParaView can play all saved frames in the PVD.

## 8.5 Play and switch to stress { #play }

1. Use **First Frame** at the top to return to the start, then click **Play**. Check that the free end moves up and down repeatedly.
2. Enable **Loop** for repeated playback. Screen playback speed depends on PC performance and animation settings; read physical time from the Time value.
3. Click **Pause** and move one frame at a time with the previous/next frame buttons. Time changes by 0.01 s.
4. With `WarpByVector1` selected in the Pipeline Browser, change the color array to the Cell Data scalar array `S.11` to see how longitudinal stress changes on the deformed shape. Stress is in Pa. Use **Rescale Custom Range** to fix the range at -40000000 to 40000000 (±40 MPa) for a consistent comparison throughout playback.

For this example, `S.11` is global X-direction stress. It is element data, so colors may be discontinuous between elements. This changes only the color array while retaining the deformation.

## 8.6 Share and check the results { #checks }

- Did you check the 201 frames and time range of 0–2 s?
- Did you use vector `D` for deformation and `D.Z` or `S.11` for colors?
- Does the tip displacement change sign while the fixed end remains still?
- Did you distinguish scale 20 from the actual displacement and stress units?

Copy the entire `animation-vtu` folder when sharing the results. Preserve the relative locations of PVD and VTU files so the recipient can open the same animation without HDB or hfStudio.
