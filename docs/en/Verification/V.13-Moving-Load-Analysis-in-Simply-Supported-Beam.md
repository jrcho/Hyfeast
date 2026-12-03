# V.13 Moving Load Analysis in Simply Supported Beam

The input files are in `Examples/V.13 Moving Load Analysis in Simply Supported Beam/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.13.1 Moving Load

A dynamic analysis is performed for a concentrated load $P=10^6$ N crossing a 10 m simply supported beam at a constant speed $v=10$ m/s, and the midspan displacement is compared with the analytical solution. The beam has a 0.4 m × 0.4 m section with $E=2.75\times10^{10}$ Pa and density 7850 kg/m³, without damping. The beam model uses 10 B3D2H elements with a `LineMoving` load, and the shell model uses 10 S4F elements with a `SurfaceMoving` load.

![](../../Verification/media/V.13.1.png)
**Figure V.13.1** Moving Load Verification Example

Table V.13.1 compares the maximum midspan deflection. The beam element models agree with the analytical solution within 0.2% regardless of the time integration method, and the S4F models are about 1.4% smaller than the analytical solution. The difference of the S4F models is the discretization error of 10 elements; dividing the same model into 20 and 40 elements gives maximum deflections of 0.4146 m and 0.4162 m, respectively. The maximum deflection of the quasi-static analysis (`Static, Quasi`) is 0.3551 m, equal to the static deflection with the load at midspan, $PL^3/48EI=0.3551$ m.

**Table V.13.1** Maximum Midspan Deflection

| Analysis | Max. deflection (m) | Time (s) |
|:---|---:|---:|
| Analytical solution | 0.4149 | 0.51 |
| B3D2H, direct integration (`LineMoving.inp`, `BeamMoving.inp`) | 0.4149 | 0.51 |
| B3D2H, HHT | 0.4147 | 0.52 |
| B3D2H, mode superposition | 0.4141 | 0.51 |
| S4F, direct integration | 0.4089 | 0.51 |
| S4F, HHT | 0.4087 | 0.51 |
| S4F, mode superposition | 0.4088 | 0.51 |

When a load passing at an offset from the beam centroid is simplified with beam elements, a vertical load and a torsional moment are moved together as shown in Figure V.13.2. This is done by specifying the moment components `Mx`, `My`, `Mz` in the Direct form of the `LineMoving` load. Moment components are applied only when the line consists of beam elements. `BeamMoving.inp` moves a vertical load of $10^6$ N together with a torsional moment of $T=0.2\times10^6$ N·m. Since torsional rotation is restrained only at the left end (node 1), the midspan torsional rotation in the quasi-static analysis with the load at position $s$ is $\theta=T\min(s,L/2)/GJ$. With $G=E/2(1+\nu)$ and $J=0.02253$ m⁴, $\theta=3.7671\times10^{-3}$ rad after the load passes midspan, which equals the analysis result.

![](../../Verification/media/V.13.2.svg)
**Figure V.13.2** Simplified analysis using beam

**Input File**

- `LineMoving.inp`: B3D2H + `LineMoving`, quasi-static (`Static, Quasi`) and dynamic analyses
- `BeamMoving.inp`: B3D2H + `LineMoving` (vertical load + torsional moment), frequency, quasi-static, and dynamic analyses
- `BeamMoving-HHT.inp`: same model as `BeamMoving.inp`, HHT time integration
- `BeamMoving-Modal.inp`: same model as `BeamMoving.inp`, mode superposition
- `ShellMoving.inp`: S4F + `SurfaceMoving`
- `ShellMoving-HHT.inp`: same model as `ShellMoving.inp`, HHT time integration
- `ShellMoving-Modal.inp`: same model as `ShellMoving.inp`, mode superposition

## V.13.2 Moving SDF System

A single-degree-of-freedom vehicle (mass-spring-damper) crossing a 25 m simply supported beam at 27.78 m/s is analyzed. This example compares results between element types (B2D2H, B3D2H, S4F) and analysis methods (direct integration, mode superposition) without an external reference solution. The mass and spring properties of the beam and vehicle are taken from an example in Yang et al. (2004). The beam has $E=2.87\times10^{9}$ Pa, $I=2.90$ m⁴, and a mass per unit length of 2303 kg/m. The vehicle has a mass of 5750 kg, a spring stiffness of 1595 kN/m, and a damping coefficient of 1000 kN·s/m. The vehicle is modeled with `PointMass` and `MovingSpring` elements, and its speed is specified with `*State, TYPE=MovingSpringSpeed`. The dynamic analysis starts from the static solution under the vehicle weight.

The beam is modeled with 10 B2D2H, B3D2H, and S4F elements, respectively, and direct integration results are compared with mode superposition results. The beam element models use a section with $A=1$ m² and $I=2.90$ m⁴, and the S4F model uses a 4 m wide, 2.0567 m thick plate whose density is adjusted to give the same mass per unit length and bending stiffness. Mode superposition uses four modes of the beam element set.

Figure V.13.3 shows the vertical displacement at midspan. While the vehicle is on the beam (0–0.9 s), the six analyses agree closely, and direct integration and mode superposition give the same result for each element type. In the free vibration after the vehicle leaves the beam, the period is 0.220 s for the beam element models and 0.215 s for the S4F model. The difference comes from the rotary inertia of the section. The beam element models include the rotary inertia of a section with a radius of gyration $\sqrt{I/A}=1.70$ m, so their first natural frequency is 4.672 Hz, equal to the beam theory value with rotary inertia, 4.672 Hz. The S4F model has little rotary inertia, and its first natural frequency of 4.787 Hz is close to the beam theory value without rotary inertia, 4.778 Hz.

![](../../Verification/media/V.13.3.png)
**Figure V.13.3** Moving SDF System

**Input File**

- `sbeam.inp`: B2D2H, direct integration
- `sbeam-Modal.inp`: B2D2H, mode superposition
- `sbeam3d.inp`: B3D2H, direct integration
- `sbeam3d-Modal.inp`: B3D2H, mode superposition
- `ssurface.inp`: S4F, direct integration
- `ssurface-Modal.inp`: S4F, mode superposition

**References**

1. Y. B. Yang, J. D. Yau, and Y. S. Wu (2004) "Vehicle-Bridge Interaction Dynamics", World Scientific
