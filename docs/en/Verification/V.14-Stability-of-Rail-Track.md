# V.14 Stability of Rail Track

The input files are in `Examples/V.14 Stability of Rail Track/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

A nonlinear analysis was performed for the rail–foundation–bridge system shown in Figure V.14.1, subjected to the temperature load, rail axial braking load, and vertical load illustrated in Figure V.14.3. The results were compared with those presented by M. A. Van (1997). The nonlinearity of the applied system is confined to the ballast, while the rail and bridge are assumed to be linearly elastic. Figure V.14.2 shows the analysis model.  

To simulate the spring connection at the top of the bridge, as shown in Figure V.14.2, a 2-node spring with a rigid arm and a vertical constraint was used to connect the rail and the bridge. For cases with rail axial loads (Case 1 and Case 2), there was no difference in results between modeling with a 2-node spring without a rigid arm and with a rigid arm. However, when a vertical load is applied (Case 3), it is essential to consider the condition in which the spring is connected to the top of the bridge via a rigid arm. The reason is that if a 2-node spring connecting the centroids of the rail and bridge is used, the rail’s axial deformation will not occur under a vertical load.


![](../../Verification/media/V.14.1.png)
**Figure V.14.1** Rail Track Stability Analysis

![](../../Verification/media/V.14.2.png)
**Figure V.14.2** Modeling

![](../../Verification/media/V.14.3.png)
**Figure V.14.3** Loading Condition

Figures V.14.4 through V.14.8 present the analysis results. In Figures V.14.6 through V.14.8, for the case with vertical load applied (Case 3), it can be seen that additional axial displacements and internal forces occur in the rail, along with shear forces in the ballast, due to the vertical load. In particular, it is observed that axial forces and moments are concentrated at the start and end points of the bridge.


![](../../Verification/media/V.14.4.png)
**Figure V.14.4** Case 1 Analysis Results

![](../../Verification/media/V.14.5.png)
**Figure V.14.5** Case 2 Analysis Results

![](../../Verification/media/V.14.6.png)
**Figure V.14.6** Case 3 Analysis Results (Rail Displacement)


![](../../Verification/media/V.14.7.png)
**Figure V.14.7** Case 2 and Case 3 Analysis Results (Internal Force of Rail and Track)


![](../../Verification/media/V.14.8.png)
**Figure V.14.8** Case 3 Analysis Results (Rotation and Moment of Rail- Enlarged View)

**Input File**

- Rail.inp

**References**

1.  M. A. Van (1997) Stability of Continuous Welded Rail Track, Delft University Press
