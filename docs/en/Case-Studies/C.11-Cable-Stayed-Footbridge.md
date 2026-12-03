# C.11 Walking and Jumping on a Cable-Stayed Footbridge with Tuned Mass Dampers

**Application.** This case examines the vibration of Super Bridge 1, a hybrid cable-stayed footbridge at the Korea Institute of Civil Engineering and Building Technology, under a single pedestrian walking or jumping once in place. The first natural frequency of the bridge before installation of the tuned mass dampers (TMDs) is compared with a field measurement. The same loads are then applied to the models with and without TMDs to compare vertical displacement and acceleration at the end of the loaded deck wing.

## Bridge and finite element model

A central tower and stay cables support three deck wings. Figure C.11.1(a) shows the supplied model in hfStudio. The two long wings extending to the left and right have ultra-high-performance concrete (UHPC) decks. The short wing in the foreground has a normal-concrete deck. A single pedestrian loads the left UHPC wing. The global $Z$ axis is vertical, with upward motion positive.

![](../../Case-Studies/media/C.11.1.png)
**Figure C.11.1** Super Bridge 1 in hfStudio (a) and Load, Observation and TMD Locations at the Loaded Wing Tip (b)

Panel (b) is a plan detail of the tip of the left wing. Walking starts at the midpoint of the end edge and progresses toward the tower. The response is recorded at **node 1001**, at the corner of the end edge. For jumping, the load acts at **node 1302**, about 0.7 m in from the tip, and the response is recorded at adjacent **node 1301** on the end edge. Squares mark the deck connections of the two TMDs on this wing. Two further TMDs occupy symmetric positions on the opposite UHPC wing.

**Table C.11.3** Finite element representation of the footbridge components

| Component | Supplied model |
|---|---|
| Deck | Four-node `S4F` shells. The UHPC deck is 70 mm thick with an elastic modulus of 45 GPa. The normal-concrete wing is 750 mm thick with a modulus of 28.57 GPa. |
| Girders and crossbeams | Rectangular girders (0.31 m × 0.35 m) run along both edges of each UHPC wing and are connected by crossbeams (0.40 m × 0.35 m). |
| Tower and cables | The tower and cables use `B3D2H` spatial beam elements. Each of the 26 cables has an area of 237 mm² and an elastic modulus of 150 GPa. All six degrees of freedom are fixed at foundation node 6100. |
| TMDs | Four point masses of 264 kg each attach to the edges of the two UHPC wings at nodes 1006, 1706, 2006 and 2706. Each connects to the deck through a vertical spring (44,800 N/m) and a viscous damper (0.1 N·s/m). |

The earlier model used truss elements for the cables. Table C.11.1 compares its frequencies with those of the current beam-element model.

## Natural frequencies

Each TMD consists of an auxiliary mass connected to the deck by a spring and a damper. As the deck vibrates, relative motion between the mass and the deck produces a force at the connection. The frequency analysis first establishes how the coupled bridge and auxiliary masses vibrate. The loaded analyses then quantify the change in deck response.

The `FRQ` step activates the bridge alone. The `TMD-FRQ` step also activates the dampers. Each extracts the ten lowest frequencies. Table C.11.1 compares the first two with the field measurement and the earlier model results. Modes are listed in ascending frequency for each configuration. Matching row numbers across configurations do not establish that the mode shapes correspond.

**Table C.11.1** Lowest Natural Frequencies of the Bridge (Hz)

| TMDs | Mode | Measured | Earlier model | Current model |
|---|---:|---:|---:|---:|
| Without | 1 | 1.91 | 1.94 | 1.906 |
| Without | 2 | — | 2.46 | 2.258 |
| With | 1 | — | 1.76 | 1.734 |
| With | 2 | — | 1.96 | 1.915 |

Before installation, the computed first frequency rounds to the measured value of 1.91 Hz. Dashes indicate unreported measurements. The natural frequency of an individual TMD, $\sqrt{k/m}/(2\pi)=2.07$ Hz, is close to the 2 Hz footfall rate used below.

## Walking load

As a foot lands, the downward contact force on the deck rises. When the foot lifts, its force returns to zero. In Figure C.11.2(a), the vertical axis gives the contact force of one foot divided by the pedestrian's static weight $W$. The normal-walk curve has two peaks, one during weight acceptance and another during push-off. The dashed line shows the onset of the next footfall. Running produces a force several times the static weight over a shorter contact period.

![](../../Case-Studies/media/C.11.2.png)
**Figure C.11.2(a)** Single-Foot Contact Forces for Walking, Jogging and Running ([Wheeler, 1982](#wheeler-1982))

Alternating the single-foot curves between the left and right feet produces the load sequences in panel (b). In the running example on the left, there is an airborne interval between contacts. In the walking example on the right, the force under the next foot builds before the preceding foot lifts.

![](../../Case-Studies/media/C.11.2b.png)
**Figure C.11.2(b)** Successive Left and Right Footfalls in Running and Walking ([Wheeler, 1982](#wheeler-1982))

Panel &#40;c) relates the gait parameters to step frequency. The upper chart plots step length against steps per second, with thin curves joining points of equal speed (m/s). At the same frequency, the lower chart gives peak force divided by body weight on the left axis and contact time per foot on the right. Faster stepping generally gives shorter contact and a larger peak force.

![](../../Case-Studies/media/C.11.2c.png)
**Figure C.11.2&#40;c)** Step Length, Speed, Peak Force and Contact Time versus Step Frequency ([Wheeler, 1982](#wheeler-1982))

### Walking load used in the analysis

The walking model represents the force under each foot with **one half-sine pulse**. A pedestrian weighing $W=700$ N walks from the end of a UHPC wing toward the tower. A, B and C in the figure below mark three successive landing points on the deck. Each force stays at its landing point and varies in magnitude while that foot is in contact. The next foot lands 0.7 m farther along, 0.5 s later. This gives two footfalls per second and an average speed of 1.4 m/s.

![](../../Case-Studies/media/C.11.3.png)
**Figure C.11.3** Successive Footfall Locations and Half-Sine Forces Applied in the Walking Analysis

Foot A lands at 0 s, reaches its peak downward force of 1,400 N (twice the static weight) at 0.30 s and lifts at 0.60 s. Foot B has already landed at 0.50 s. During the shaded interval from 0.50 to 0.60 s in panel (b), **two forces act simultaneously at points 0.7 m apart**. At 0.55 s, the falling force at A and the rising force at B are both about 362 N. The two arrows in panel (a) show this instant. Foot C lands at 1.00 s and repeats the cycle.

For the `PedestrianMoving` load in `moving.inp`, let $\tau$ be the elapsed time since a foot landed. The plot shows the **magnitude** of the downward force. In the model, upward is positive and the vertical force applied by that foot is

$$
F_z(\tau)=
\begin{cases}
-1400\sin\!\left(\pi\tau/0.60\right)\;\mathrm{N}, & 0\le\tau\le0.60\;\mathrm{s},\\
0, & \text{otherwise}.
\end{cases}
$$

The solver uses the shape functions of the deck shell containing each landing point to distribute that force to the element nodes. When two feet are in contact, the loads from both positions contribute to the bridge response. The next figure compares that response at node 1001.

### Bridge response during walking

Both the walking and jumping analyses use a 0.01 s time step and a duration of 10 s. Rayleigh damping gives 0.7% damping at the first two natural frequencies of each configuration. The peaks below are the maximum absolute vertical components recorded at the specified node over those 10 s.

In Figure C.11.4, the upper plot shows displacement and the lower plot shows acceleration. Negative displacement denotes downward deflection. The blue curve represents the bridge alone and the orange curve includes all four TMDs under the same walking load. For example, the reduction in peak acceleration uses the maximum absolute value of each curve.

$$
\left(1-\frac{0.23574}{0.56387}\right)\times100=58.2\%.
$$

![](../../Case-Studies/media/C.11.4.png)
**Figure C.11.4** Vertical Displacement and Acceleration at Node 1001 During Walking

Without TMDs, repeated footfalls build up the response at wing-tip node 1001. Acceleration peaks at 0.564 m/s² at 4.03 s. The TMDs reduce peak acceleration to 0.236 m/s² (58.2%) and peak displacement from 4.124 mm to 2.894 mm (29.8%).

## Jumping load

A single vertical pulse acts at node 1302 near the tip of the same wing. The response is recorded at adjacent node 1301. The pulse begins at 0.025 s, peaks at 0.150 s and ends at 0.275 s. The input samples a sine-squared pulse at 0.0125 s intervals over the 0.25 s duration and interpolates linearly between samples. The peak load is the pedestrian weight of 700 N multiplied by the load factor $K_p$.

The vertical jump force as a fraction of body weight $W$ is given below. Here $\tau$ is the time since contact, $t_d$ is the contact duration and $K_p=F_{\max}/W$ is the ratio of peak force to body weight.

$$
\frac{|F_z(\tau)|}{W}=K_p\sin^2\!\left(\frac{\pi\tau}{t_d}\right),\qquad 0\le\tau\le t_d.
$$

![](../../Case-Studies/media/C.11.5.png)
**Figure C.11.5** Single Jump Pulses Applied at Node 1302 for Four Peak Load Factors

The four curves in Figure C.11.5 are the inputs to four separate load cases. Each acts once at the same location. For example, the red curve reaches 2,800 N at 0.150 s and ends at 0.275 s. The oscillations in Figure C.11.6 after that time are the bridge response after the load has been removed.

**Table C.11.2** Peak Absolute Vertical Response at Node 1301 After a Single Jump

| $K_p$ | Peak load (N) | Displ. without TMDs (mm) | Displ. with TMDs (mm) | Accel. without TMDs (m/s²) | Accel. with TMDs (m/s²) |
|---:|---:|---:|---:|---:|---:|
| 1 | 700 | 0.999 | 0.974 | 0.193 | 0.154 |
| 2 | 1,400 | 1.997 | 1.947 | 0.386 | 0.308 |
| 3 | 2,100 | 2.996 | 2.921 | 0.578 | 0.462 |
| 4 | 2,800 | 3.994 | 3.895 | 0.771 | 0.615 |

![](../../Case-Studies/media/C.11.6.png)
**Figure C.11.6** Vertical Response at Node 1301 to a Single 2,800 N Jump Pulse

Doubling the jump load doubles displacement and acceleration in this linear model. At $K_p=4$, the TMDs reduce peak displacement by 2.5% and peak acceleration by 20.2%. In both configurations, peak acceleration occurs after the pulse ends, at 0.73 s without TMDs and at 0.47 s with TMDs. These reductions refer to a single jump at observation node 1301. The walking reductions refer to repeated footfalls observed at node 1001.

The first natural frequency before TMD installation is the quantity that can be compared directly with a field measurement. The reductions for walking and jumping compare two models for the specified pedestrian weight, pulse shape, damping and observation point. The bridge continues to vibrate after a single jump pulse ends, so the comparison uses the full response history, including the loading interval.

## Input files and execution

Copy `Examples/C.11 Cable-Stayed Footbridge/` from the installation folder into a working folder. Keep the three inputs together and run the following commands from the copy as described in [Running hfAnalyzer](../hfAnalyzer/3.1-Running.html). Use `run-all.bat` to run them all.

```bat
hfAnalyzer FootBridge.inp
hfAnalyzer moving.inp
hfAnalyzer jumping.inp
```

`FootBridge.inp` defines the shared bridge model and frequency steps. Both dynamic inputs include it, so either can be run on its own. Compare the frequencies in `FootBridge.log` with `Result/frequencies.csv`.

**Table C.11.4** History files and output columns for responses with and without TMDs

| Figure | History without TMDs | History with TMDs | Columns to plot |
|---|---|---|---|
| C.11.4 Walking | `Moving.csv` | `MovingTMD.csv` | `D.Z@1001`, `A.Z@1001` |
| C.11.6 Jumping ($K_p=4$) | `Jump-Sine-4-0.25.csv` | `JumpTMD-Sine-4-0.25.csv` | `D.Z@1301`, `A.Z@1301` |

Use `STime` (s) on the horizontal axis. Multiply displacement in m by 1,000 to obtain the plotted mm. Acceleration is in m/s². Compare the maximum absolute value of each column with the corresponding row of `Result/peak-response.csv`. For the other jumps in Table C.11.2, replace the factor 4 in both filenames with 1, 2 or 3.

The historical calculation sheets record responses for walking, jumping and individual load factors. `Moving.csv` and `Jumping.csv` contain the Z responses with and without TMDs. The four files from `Sine-1-0.25.csv` through `Sine-4-0.25.csv` record Y displacement, velocity and acceleration at nodes 1301 and 1706 in a separate analysis. Each contains 1,000 samples from 0.01 s through 10 s. For example, the maximum absolute value in the `N1301-A-Y` column of `Sine-1-0.25.csv` is 0.2418. The historical tables retain their original axis labels. The current jump analysis reports `A.Z@1301`.

## References

- Korea Institute of Civil Engineering and Building Technology (2009), 하이브리드 사장교 통합 기술 개발 (in Korean).
- DM Engineering (2007), 초고성능콘트리트 보도교 설계 용역 보고서 (in Korean).
- Wheeler, J. E. (1982), Prediction and Control of Pedestrian-Induced Vibration in Footbridges, *Journal of the Structural Division*, ASCE.
  {: #wheeler-1982 }
- Sim, J., et al. (2008), Statistical Model of Crowd Jumping Loads, *Journal of Structural Engineering*, ASCE.
