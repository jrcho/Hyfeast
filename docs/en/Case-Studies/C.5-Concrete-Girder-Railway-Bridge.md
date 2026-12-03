# C.5 KTX Moving Load on High-Speed Railway Concrete Girder Bridges

**Application.** Double-track IPC girder bridges of 30 m and 35 m span are modeled together with ballast or concrete track, and a KTX train runs over them as moving point loads at 0 to 420 km/h to check the dynamic safety of the bridges against the Railway Design Standard (2011). The comparison baseline is the 2024 re-analysis and correction (below, the re-analysis) of the KTX analyses of "Dynamic Safety Analysis of IPC Girder Railway Bridges" (Korea Institute of Civil Engineering and Building Technology, 2012), made with the new beam element and section calculation of Hyfeast. The original report covered the KTX, freight and Saemaul trains; the re-analysis and this case study cover the KTX only. This case study takes over the model and analysis conditions of the re-analysis and recomputes them with the current hfAnalyzer.

The design criteria and the resonance theory decide what is checked and at which speeds; then the bridge and track data are summarized, the way they are turned into nodes, elements and constraints of the input files is described, and the loads, the analysis conditions and the results follow.

## Design Standards for Railway Bridges

The Korean standards are the Railway Design Standard (Railway Bridges, 2004) for conventional bridges up to 200 km/h, the High-Speed Railway Design Standard (Roadbed, 2005) and the Honam High-Speed Railway Design Guideline (2007) for high-speed lines, and the Railway Design Standard (2011), which merged the conventional and high-speed standards. Foreign standards are EUROCODE (ENV 1991-2 Part 2), the Japanese Design Standards for Railway Structures (Displacement Limits, 2006) and the Taiwanese high-speed railway design standard. This case study checks against the latest Railway Design Standard (2011) and also considers the frequency band of EUROCODE for the deck acceleration.

### Railway Design Standard (Railway Bridges, 2004)

It applies to railway bridges with design speeds up to 200 km/h and spans up to 150 m. The standard train load LS-22 is multiplied by an impact factor for the dynamic effect, and the only rule on the dynamic properties is a recommended natural frequency range. For first-class lines the frequency of the first bending mode should lie within the limits of Figure C.5.1 according to UIC 776-1R Appendix 102.

![](../../Case-Studies/media/C.5.1.png)
**Figure C.5.1** Upper and Lower Limits of the Natural Frequency against Span Length (UIC 776-1R)

### High-Speed Railway Design Standard (Roadbed, 2005)

There are no natural frequency limits; deflection, acceleration, rotation and twist are limited as operating conditions. In design, the deformations and stresses of the HL load with the impact factor and of the real trains with the dynamic amplification are both checked; for double track the deck vibration and deflection are checked with one track loaded. For running safety the maximum distance between fixed points of the structure is 80 m, or 400 m with rail expansion devices.

- Resonance is to be avoided where possible at any train speed, or deformation safety at resonance is to be ensured; the vertical acceleration of the whole deck is at most $0.35g$.
- The change of the deck twist angle (track twist) with real trains and their dynamic amplification is within $1.2\,\mathrm{mm/3m}$.
- For double-track bridges with ballast, the sum of the end rotations from the HL load with the impact factor and the top-bottom temperature difference is at most $\theta=3.5\times10^{-3}\,\mathrm{rad}$ at an end next to an abutment or embankment and $\theta_1+\theta_2=5\times10^{-3}\,\mathrm{rad}$ between bridges; for single-track bridges $6.5\times10^{-3}$ and $10\times10^{-3}\,\mathrm{rad}$.
- For bridges with speeds of 220 km/h or more, the end rotation from dynamic analysis with real trains (without temperature) is at most $\theta=2\times10^{-3}/h$ next to an abutment or embankment and $\theta_1+\theta_2=4\times10^{-3}/h$ rad between bridges, where $h$ (m) is the height from the rail level to the fixed level without horizontal movement due to bending (section centroid or bearing rotation center).
- The deflection under the HL load without impact factor, or under real trains with the dynamic factor, measured on the loaded axis, is $f/L\le1/1700$.
- Riding comfort limits the vertical acceleration in the coach to $0.05g$.

### Honam High-Speed Railway Design Guideline (2007)

This guideline for the passenger-only Honam high-speed line regulates the dynamic analysis in detail.

- Bridges with speeds of 200 km/h or more are analyzed dynamically because of the resonance risk of regularly spaced loads. Where some sections are slower than 200 km/h, resonance is still to be avoided where possible or deformation safety at resonance ensured.
- The dynamic analysis is a time history analysis or a mode superposition. The time step is sufficiently small; mode superposition includes the first bending and torsion modes and at least the first five global modes. The analysis runs from the train entering the bridge until it has completely left it.
- The speeds go up to 1.2 times the design speed at intervals of at most 20 km/h and must include the critical speed $V_{cr}=f_1 S_{eff}$ from the free vibration analysis, where $f_1$ is the first bending frequency and $S_{eff}$ the governing load spacing, the coach center distance, 18.7 m for the KTX and G7.
- Trains are moving point loads in principle; multi-dimensional train models with train-bridge interaction may be used if needed. A continuous bridge is modeled entirely, and of repeated simple spans one span is modeled, with a model at least as detailed as the grillage of the static design. Simplified space frames keep the eccentricity so that loads act at their real positions. Material and section properties are those of the static design, and all masses, including secondary dead loads, are included. The dynamic analysis loads one track at its center regardless of the number of tracks.
- The lower limit of the first bending frequency is $n_0=80/L$ ($L=4$ to 20 m) and $n_0=23.58L^{-0.592}$ ($L=20$ to 100 m); otherwise a refined moving load analysis is required.
- Under the most unfavorable placement of the standard live load with the impact factor, the maximum deck deflection is $f/L\le1/600$.
- For riding comfort the vertical deflection $L/\delta$ under the standard train load with impact factor on one track is limited by span and speed as in Figure C.5.2. These are "very good" limits for simple bridges of three or more spans; simple bridges of one or two spans and two-span continuous bridges use 70 %, continuous bridges of three or more spans 90 % (Table C.5.1). The vertical coach acceleration is $1.0$ (very good), $1.3$ (good) and $2.0\,\mathrm{m/s^2}$ (acceptable).
- Excessive deck acceleration causes track instability, loss of wheel-rail contact and bearing uplift, so the maximum vertical acceleration of concrete-track bridges is at most $0.5g=5.0\,\mathrm{m/s^2}$.
- Track twist, the change of cant between both rails at two points 3 m apart, is within $1.5\,\mathrm{mm/3m}$, and with the twist from the track alignment (transition curves) within $7.5\,\mathrm{mm/3m}$. End rotations are not limited.

![](../../Case-Studies/media/C.5.2.png)
**Figure C.5.2** Vertical Deflection Limits $L/\delta$ for Riding Comfort of Simple Bridges of Three or More Spans

**Table C.5.1** Vertical Deflection Limits for "Very Good" Riding Comfort at 350 km/h (Honam High-Speed Railway Guideline, 2007)

| Bridge | 10 m | 20 m | 30 m | 40 m | 50 m | 60 m | 65 m | 70 m | 80 m | 90 m | 100 m | 110 m | 120 m |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Simple bridges of 3 or more spans | L/1500 | L/1500 | L/1600 | L/1900 | L/2200 | L/2500 | L/2700 | L/2600 | L/2400 | L/2300 | L/2100 | L/1900 | L/1700 |
| Continuous bridges of 3 or more spans | L/1400 | L/1400 | L/1500 | L/1800 | L/2000 | L/2300 | L/2500 | L/2400 | L/2200 | L/2100 | L/1900 | L/1800 | L/1600 |
| Simple bridges of 1 or 2 spans, 2-span continuous bridges | L/1100 | L/1100 | L/1200 | L/1400 | L/1600 | L/1800 | L/1900 | L/1800 | L/1700 | L/1600 | L/1500 | L/1400 | L/1200 |

### Railway Design Standard (2011)

This standard merges the conventional and high-speed standards. Conventional bridges with design speeds up to 200 km/h are checked dynamically only when the first natural frequency is 3.0 Hz or lower. The dynamic analysis covers speeds up to 1.1 times the design speed at 10 km/h intervals, including the resonance speeds. The items are the deck vertical acceleration ($0.35g$ for ballast track, $0.5g$ for concrete track), the vertical deflection (Table C.5.2) and the deck twist ($1.2\,\mathrm{mm/3m}$); end rotations are not checked. The lower limit of the damping ratio for dynamic analysis follows the bridge type and span as in EUROCODE (Table C.5.3). Unlike EUROCODE, no additional damping is specified.

**Table C.5.2** Maximum Vertical Deflection for "Very Good" Riding Comfort (Railway Design Standard, 2011)

| Design speed $V$ (km/h) | 0-20 m | 25 m | 30 m | 35 m | 40 m | 45 m | 50 m | 55 m | 60-75 m | 80-95 m | 100-120 m |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $270<V\le350$ | L/1500 | L/1500 | L/1600 | L/1750 | L/1900 | L/2100 | L/2200 | L/2350 | L/2500 | L/2200 | L/1900 |
| $200<V\le270$ | L/1300 | L/1400 | L/1500 | L/1600 | L/1700 | L/1900 | L/2000 | L/2100 | L/2000 | L/1700 | L/1400 |
| $V\le200$ | L/1100 | L/1200 | L/1300 | L/1500 | L/1500 | L/1400 | L/1300 | L/1200 | L/1100 | L/800 | L/600 |

**Table C.5.3** Lower Limits of the Damping Ratio (%) for Dynamic Analysis, $L$ = Span (m)

| Bridge type | Span $<20\,\mathrm{m}$ | Span $\ge20\,\mathrm{m}$ |
|---|---|---|
| Steel (plate girder) | $0.5+0.125(20-L)$ | 0.5 |
| Composite, PSC | $1.0+0.07(20-L)$ | 1.0 |
| Filler beam, reinforced concrete | $1.5+0.07(20-L)$ | 1.5 |

**Table C.5.4** Comparison of the Korean Design Standards

| Purpose | Item | Railway (2004) | High-speed (2005) | Honam guideline (2007) | Railway (2011) |
|---|---|---|---|---|---|
| Running safety | Lower natural frequency limit | $23.58L^{-0.592}$ | - | $23.58L^{-0.592}$ | 3 Hz (moving load analysis needed for conventional lines up to 200 km/h) |
| Running safety | Maximum deck vertical acceleration | - | Ballast $0.35g$ | Concrete track $0.5g$ | Ballast $0.35g$, concrete track $0.5g$ |
| Running safety | Maximum deck end rotation | - | Concrete track $2\times10^{-3}/h$ rad | - | - |
| Running safety | Track twist | - | $1.2\,\mathrm{mm/3m}$ | $1.5\,\mathrm{mm/3m}$ | $1.2\,\mathrm{mm/3m}$ |
| Riding comfort | Maximum vertical deflection | $L/1600$ | $L/1700$ | Table C.5.1 | Table C.5.2 |

### EUROCODE (ENV 1991-2 Part 2)

Design is based on static analysis in principle, with the standard load LM71 (or SW/0, SW/2) multiplied by the dynamic factor $\Phi$. A flowchart based on the train speed, the bridge type and dynamic properties, and the relation between resonance and operating speeds decides whether a dynamic analysis is needed. If so, real trains (RT) or the HSLM loads are analyzed from 40 m/s (144 km/h) up to 1.2 times the maximum line speed, with finer steps near the resonance speeds $v_i=n_0\lambda_i$, where $n_0$ is the first natural frequency of the unloaded structure, $\lambda_i=d/i$ ($i=1,2,3,4$) the principal wavelength of excitation and $d$ the regular load spacing. The dynamic analysis with real trains considers:

- moving point loads, neglecting the vehicle-bridge mass interaction;
- closely spaced modes, the interaction of bending and torsion modes, local behavior and skew;
- the load distribution by the track for loaded lengths up to 10 m, since single point axle loads overestimate the dynamic effect;
- additional damping when spans up to 30 m are modeled with moving point loads.

Following UIC 776-1, the natural frequency limits $94.76L_\Phi^{-0.748}$ (upper), $80/L_\Phi$ ($4\le L_\Phi\le20\,\mathrm{m}$) and $23.58L_\Phi^{-0.592}$ ($20<L_\Phi\le100\,\mathrm{m}$) (lower) decide whether a dynamic analysis is needed. For running safety the vertical deflection under LM71 (or SW/0, SW/2) in the most unfavorable placement (including multiple tracks) is at most $L/600$; for riding comfort the deflection with one track loaded is limited by speed-dependent graphs (about $L/1700$ for 350 km/h and a 40 m span), without the load classification factor $\alpha$. The more unfavorable of the real-train dynamic analysis and LM71 with the dynamic factor is used. The vertical car body acceleration is $1.0$ (very good), $1.3$ (good) and $2.0\,\mathrm{m/s^2}$ (acceptable).

For ballast and track stability the deck vertical acceleration is limited to $0.35g$ for ballast track and $0.5g$ for concrete track, evaluated up to the largest of 30 Hz, $1.5f_1$ and $f_3$ ($f_1$ and $f_3$ are the first and third natural frequencies). Analyses or measurements with a wider band are low-pass filtered. End rotations and twist are not limited. The lower damping limits are those of Table C.5.3, to which additional damping may be added.

### Japanese and Taiwanese Standards

In 2006 Japan issued the Design Standards for Railway Structures and Commentary (Displacement Limits), with displacement limits subdivided by train type and speed, safety and serviceability, and normal and earthquake conditions. Both running safety and riding comfort are expressed as vertical deflection limits by train type (Shinkansen, electric and diesel cars, locomotives), single or double track, maximum speed and span. The car body acceleration limit underlying the riding comfort limits is $2.0$ for $f<1.5$, $3.0/f$ for $1.5\le f<6.0$ and $0.5\,\mathrm{m/s^2}$ for $6.0\le f<20.0$, with $f$ in Hz. End rotations and twist are not limited.

The Taiwanese high-speed railway standard uses the UIC natural frequency limits and analyzes up to 350 km/h with one track loaded. The vertical deck acceleration is at most $0.35g$ and the twist within $0.4\,\mathrm{mm/m}$. The end rotation at expansion joints, for ballastless track and slabs with continuous welded rail, is $8\times10^{-3}/h$ between bridge and abutment and $\theta_1+\theta_2=8\times10^{-3}/h$ rad between simple spans (the sum of $4\times10^{-3}/h_i$ for spans of different girder heights); with rail joints $10\times10^{-3}/h$ and the sum of $5\times10^{-3}/h_i$. $h$ is the distance from the bearing center to the top of the rail. The deflection limit is $L/\Delta=2200$ for one to five spans and, beyond five spans, $2200/\sqrt{(5L+167)/(L_T+167)}$ ($L_T<800\,\mathrm{m}$) or $2200/\sqrt{(5L+167)/967}$ ($L_T\ge800\,\mathrm{m}$), with $L_T$ the total bridge length and $\Delta$ the maximum deflection with one track loaded.

### Items Checked in This Case Study

Following the Railway Design Standard (2011), the maximum vertical deck deflection is checked for riding comfort, and the maximum vertical deck acceleration and the track twist for running safety. The deflection limits are those of Table C.5.2 for the KTX ($270<V\le350$) and spans of 30 m and 35 m, with $L$ the distance between bearings, 29.0 m and 33.9 m.

**Table C.5.5** Items Checked in This Case Study (Railway Design Standard, 2011)

| Purpose | Item | Criterion |
|---|---|---|
| Running safety | Maximum deck vertical acceleration | Ballast track $0.35g=3.434\,\mathrm{m/s^2}$, concrete track $0.5g=4.905\,\mathrm{m/s^2}$ |
| Running safety | Track twist | $1.2\,\mathrm{mm/3m}$ |
| Riding comfort | Maximum vertical deflection (KTX) | 30 m: $L/1600=18.13\,\mathrm{mm}$, 35 m: $L/1750=19.37\,\mathrm{mm}$ |

## Resonance and Cancellation

Train loads can be idealized as moving loads at a regular spacing, the effective spacing being the governing distance between vehicles. The KTX carries one bogie (two axles, $2\times17\,\mathrm{t}$) every $18.7\,\mathrm{m}$ of coach center distance, and the freight train $4\times20\,\mathrm{t}$ every $13.95\,\mathrm{m}$ (Figure C.5.3).

![](../../Case-Studies/media/C.5.3.png)
**Figure C.5.3** Effective Load Spacing of the Freight Train and the KTX

When moving loads $P_k$ cross a simple beam of span $L$ at speed $v$, the equation of mode $n$ is (Figure C.5.4)

$$
M_n\ddot q_n+K_n q_n=P_n(t),\qquad M_n=\frac{mL}{2},\qquad K_n=\frac{n^4\pi^4EI}{2L^3},\qquad P_n(t)=\sum_k P_k\,\Pi_{T}(t-t_k)\sin\frac{n\pi v(t-t_k)}{L}
$$

where $\Pi_T$ is one only during the time $T=L/v$ that load $k$ is on the bridge, and $t_k$ is the time load $k$ enters the bridge.

![](../../Case-Studies/media/C.5.4.png)
**Figure C.5.4** Moving Loads at a Regular Spacing on a Simple Beam and the Modal Equation

With the load spacing equal to the effective spacing $d$, the response of an odd mode is proportional to the expression below. Even modes vanish at midspan, where the response is largest, and are left out.

$$
q_n \sim \frac{\cos(\omega_n L/2v)}{\sin(\omega_n d/2v)},\qquad n=1,3,\dots
$$

Resonance occurs where the denominator vanishes and cancellation where the numerator vanishes:

$$
\text{Resonance: } v=\frac{f_n d}{i}=f_n d,\ \frac{f_n d}{2},\ \frac{f_n d}{3},\dots\qquad
\text{Cancellation: } v=\frac{f_n L}{j+0.5}=\frac{f_n L}{0.5},\ \frac{f_n L}{1.5},\ \frac{f_n L}{2.5},\dots
$$

with $\omega_n=2\pi f_n$. For given natural frequencies, effective spacing and span there are infinitely many discrete speeds at which the response grows or shrinks. For the first bending mode, which governs the response, $v=f_1 d$ is the primary resonance speed and $v=f_1 d/2$ the secondary resonance speed. The same conditions hold for the first torsion mode; when the first bending and torsion modes are too close, the response at the resonance speeds grows, which is why EUROCODE then requires a refined analysis.

The cancellation spans, at which the response is suppressed even at the primary resonance speed, follow from $f_1 d=f_1 L/(j+0.5)$:

$$
L=d\,(j+0.5),\qquad j=0,1,2,\dots
$$

**Table C.5.6** Cancellation Spans (m)

| Train | $d$ (m) | $j=0$ | $j=1$ | $j=2$ | $j=3$ | $j=4$ |
|---|---|---|---|---|---|---|
| KTX | 18.7 | 9.35 | 28.05 | 46.75 | 65.45 | 84.15 |
| Freight | 13.95 | 6.975 | 20.925 | 34.875 | 48.825 | 62.775 |
| Saemaul | 23.5 | 11.75 | 35.25 | 58.75 | 82.25 | 105.75 |

A 30 m span is close to the KTX cancellation span of 28.05 m, so a small response is expected. A 35 m span is away from the KTX cancellation spans, so a large response at resonance is expected, and the acceleration, deflection and twist must be checked with a refined dynamic analysis.

## Bridges

### Dimensions

Both bridges are single-span double-track IPC girder bridges with a width of $B=10.9\,\mathrm{m}$ and a $280\,\mathrm{mm}$ slab. Five girders lie at $2\,\mathrm{m}$ spacing ($y=1.45$, 3.45, 5.45, 7.45, 9.45 m), and the track centers are at $y=3.3$ and 7.6 m. Each girder consists of a tapered part at a support, a uniform part and a tapered part at the other support.

**Table C.5.7** Bridges

| Item | 30 m bridge | 35 m bridge |
|---|---|---|
| Bridge length | 29.9 m | 34.9 m |
| Span (distance between bearings) | 29.0 m | 33.9 m |
| Girders | 5, height 2.2 m | 5, height 2.6 m |
| Crossbeams | 5, $300\times2000\,\mathrm{mm}$ | 6, $300\times2400\,\mathrm{mm}$ |
| Tapered length (from the bearing) | 4.15 m | 4.10 m |
| Track | Ballast (`IPC30L2B`), concrete (`IPC30L2C`) | Ballast (`IPC35L2B`), concrete (`IPC35L2C`) |

![](../../Case-Studies/media/C.5.5.png)
**Figure C.5.5** Cross Sections of the 30 m Bridge with (a) Ballast Track and (b) Concrete Track; One Half at the Support, the Other at the Middle

![](../../Case-Studies/media/C.5.6.png)
**Figure C.5.6** Plan and Side View of the 30 m Bridge

![](../../Case-Studies/media/C.5.7.png)
**Figure C.5.7** Cross Sections of the 35 m Bridge with (a) Ballast Track and (b) Concrete Track

![](../../Case-Studies/media/C.5.8.png)
**Figure C.5.8** Plan and Side View of the 35 m Bridge

### Materials

The elastic modulus of concrete is $E_c=8500\sqrt[3]{f_{cu}}$ [MPa] with $f_{cu}=f_{ck}+8$ [MPa]. The Poisson's ratio is 0.1667, and the unit weight for the mass is $24.5\,\mathrm{kN/m^3}$ (density $2450\,\mathrm{kg/m^3}$).

**Table C.5.8** Concrete

| Member | $f_{ck}$ (MPa) | $E_c$ (GPa) | Input material |
|---|---|---|---|
| Girders, crossbeams | 40 | 30.891 | `GirderCB` |
| Slab | 27 | 27.804 | `concreteMid`, `concreteSide` |
| TCL | 30 | 28.577 | `concrete30` |

### Girder Sections

The girder sections are made in hf2DStudio by meshing the shapes of the end section (start of the taper) and the middle section (end of the taper) (Figure C.5.9, source `IPC.sec`). The meshes are stored in `IPCSection.inp` as `*CellMeshPoint`, and hfAnalyzer computes the section constants. `*Section, Type=Beam, Taper=Group` interpolates between the two sections in the tapered parts, with the support-side sections `GLVar30`, `GRVar30` (`GLVar35`, `GRVar35` for 35 m) and the uniform section `GC30` (`GC35`). Table C.5.9 lists the section constants given in the re-analysis. The origin of the section coordinates is 1.1 m (30 m bridge) or 1.3 m (35 m bridge) above the girder bottom, half the girder height, where the girder nodes of the model lie.

![](../../Case-Studies/media/C.5.9.png)
**Figure C.5.9** Girder Section Meshes in hf2DStudio, End (Left) and Middle (Right): (a) 30 m and (b) 35 m Bridge

**Table C.5.9** Girder Section Constants

| Constant | 30 m middle | 30 m end | 35 m middle | 35 m end | Note |
|---|---|---|---|---|---|
| $A$ (m²) | 0.81865 | 1.99572 | 0.89865 | 2.3722 | Area |
| $I_y$ (m⁴) | 0.531886 | 0.814903 | 0.808138 | 1.35952 | Strong axis |
| $I_z$ (m⁴) | 0.0326041 | 0.137195 | 0.0328708 | 0.165165 | Weak axis |
| $J$ (m⁴) | 0.0186337 | 0.397942 | 0.0197006 | 0.500283 | Torsion |
| $A_{sy}$ (m²) | 0.46968 | 1.59853 | 0.470127 | 1.85272 | |
| $A_{sz}$ (m²) | 0.418096 | 1.65722 | 0.491683 | 1.96189 | |
| $z_c$ (m) | −0.0381206 | 0.00804567 | −0.0439297 | 0.0154242 | Centroid |

The crossbeams have rectangular sections (`*Cell, Type=Rectangle`) of $0.3\times2.0\,\mathrm{m}$ ($0.3\times2.4\,\mathrm{m}$ for 35 m).

### Slab and Added Mass

The slab is a $280\,\mathrm{mm}$ shell. Layers without stiffness are added to the slab density as mass only. The middle part where the tracks lie (`SlabMid`, $y=1.0$ to $9.9\,\mathrm{m}$) carries the ballast ($400\,\mathrm{mm}$, $19\,\mathrm{kN/m^3}$) for ballast track or the PCL layer ($150\,\mathrm{mm}$, $24.5\,\mathrm{kN/m^3}$) for concrete track. Both edges (`SlabSide`, $y=0$ to 1.0 and 9.9 to $10.9\,\mathrm{m}$) carry the parapet concrete ($440\,\mathrm{mm}$), whose stiffness is neglected.

**Table C.5.10** Equivalent Slab Densities (kg/m³)

| Region | Ballast track | Concrete track |
|---|---|---|
| `SlabMid` | $(2450\times0.28+1900\times0.40)/0.28=5164.29$ | $(2450\times0.28+2450\times0.15)/0.28=3762.5$ |
| `SlabSide` | $(2450\times0.28+2450\times0.44)/0.28=6300$ | 6300 |

## Track

### Track Types

The concrete track is assumed to be RHEDA 2000 (Figure C.5.10). A $150\,\mathrm{mm}$ PCL layer is cast over the whole slab and anchored to the slab sides with reinforcement. Shear keys of $700\times700\times130\,\mathrm{mm}$ are cast with the PCL for the shear connection to the TCL. The sleepers are placed at $650\,\mathrm{mm}$ and the TCL layer is cast. A TCL block is 6 to 8 m long, 2.8 m wide and 330 to 390 mm high, its length matched to the span; for example a 35 m span has five 7 m blocks, a 40 m span five 8 m blocks and a 25 m span 6 m + 7 m + 6 m + 6 m.

![](../../Case-Studies/media/C.5.10.png)
**Figure C.5.10** Concrete Track RHEDA 2000: (a) Section, (b) Side View and (c) Plan

The ballast track is a conventional track with ballast ($400\,\mathrm{mm}$) under the sleepers, which are spaced at $600\,\mathrm{mm}$.

### Track Models

The girders and crossbeams are two-node beam elements and the slab four-node shells; with the girder height taken into account, the girders are linked to the slab and to the bearings with beam-type constraints. The track is modeled as follows (Figures C.5.11, C.5.12, Table C.5.11).

- Concrete track: the PCL layer is mass only. The TCL layer, with a mean height of $360\,\mathrm{mm}$, is divided into three layers of solid elements so that it distributes the load, and the blocks are separated longitudinally. The bottom nodes of the TCL blocks are tied to the slab with Node-To-Surface constraints in the vertical (Z) direction only, and at the shear keys in the two in-plane directions (X, Y). The sleepers are part of the TCL and not modeled separately. Rail supports (sleeper nodes) at $650\,\mathrm{mm}$ on the TCL top are tied to the TCL top with Node-To-Surface, and two-node springs (track springs) representing the rail pads and fasteners connect them to the rails.
- Ballast track: the sleepers and rails are beam elements and the ballast two-node springs (track springs). The ballast under the sleepers is relatively soft, so the rails share nodes with the sleepers without springs between them. The bottom nodes of the track springs on the bridge are tied to the slab with Node-To-Surface.
- For rail continuity, the rails extend one bridge length over the embankment on each side, supported by ground-spring track springs.

![](../../Case-Studies/media/C.5.11.png)
**Figure C.5.11** Model of the Bridge with Concrete Track: Longitudinal (Top) and Transverse (Bottom) Views

![](../../Case-Studies/media/C.5.12.png)
**Figure C.5.12** Model of the Bridge with Ballast Track: Longitudinal (Top) and Transverse (Bottom) Views

**Table C.5.11** Elements and Constraints of the Bridge Models

| Part | Member | Element/constraint | Note |
|---|---|---|---|
| Bridge | Girders | Two-node beam | |
| Bridge | Crossbeams | Two-node beam | |
| Bridge | Slab | Four-node shell | Includes ballast, PCL and parapet mass |
| Bridge | Girders and crossbeams to slab | Beam-type constraint | |
| Bridge | Girders to bearing nodes | Beam-type constraint | |
| Bridge | Parapet concrete | Mass only | |
| Concrete track | PCL | Mass only | |
| Concrete track | TCL (with sleepers) | Eight-node solid | Three layers, 360 mm in total |
| Concrete track | TCL bottom to slab | Node-To-Surface | Z; X, Y at the shear keys |
| Concrete track | Rails | Two-node beam | |
| Concrete track | Sleepers | Not modeled | Part of the TCL, 0.65 m spacing |
| Concrete track | Rail to sleeper on the bridge | Two-node spring | |
| Concrete track | Sleeper node to TCL top | Node-To-Surface | |
| Concrete track | Rail to ground off the bridge | Ground spring | |
| Ballast track | Ballast | Two-node spring, ground spring | Track springs |
| Ballast track | Sleepers | Two-node beam | 0.6 m spacing |
| Ballast track | Rails | Two-node beam | |
| Ballast track | Track spring bottom to slab | Node-To-Surface | |

### Track Materials and Sections

Both tracks use the high-speed rail UIC 60 for speeds above 200 km/h. The sleepers of the ballast track are the 2.4 m long Korean National Railroad 1989 type (40 MPa); the taper is neglected and the middle section (top width 180 mm, bottom width 220 mm, height 180 mm) is used.

**Table C.5.12** Rail UIC 60 and Sleeper

| Item | Rail UIC 60 | Sleeper (1989 type, middle) |
|---|---|---|
| Elastic modulus | 210 GPa | 30.891 GPa |
| Density | 7845 kg/m³ | 0 (sleeper mass not included) |
| $A$ (m²) | $7.686\times10^{-3}$ | $3.600\times10^{-2}$ |
| $I_y$ (m⁴) | $3.055\times10^{-5}$ (strong axis) | $9.688\times10^{-5}$ |
| $I_z$ (m⁴) | $5.083\times10^{-6}$ (weak axis) | $1.212\times10^{-4}$ |
| $J$ (m⁴) | $2.200\times10^{-6}$ | $1.809\times10^{-4}$ |

The TCL consists of three layers of eight-node solids, $360\,\mathrm{mm}$ thick, $f_{ck}=30\,\mathrm{MPa}$, $E_c=28.6\,\mathrm{GPa}$, $24.5\,\mathrm{kN/m^3}$. The PCL ($150\,\mathrm{mm}$) and the ballast ($400\,\mathrm{mm}$, $19\,\mathrm{kN/m^3}$) enter only as slab mass; the stiffness and damping of the ballast are represented by the track springs.

### Track Springs

The track spring constants and damping coefficients are values per rail and per support point, derived for this model (Tables C.5.13, C.5.14). For concrete track they are the contribution of the rail pads and fasteners (rail-to-sleeper connection); for ballast track they include the rail-to-sleeper connection, the ballast and the embankment. The ballast track uses the values of the conventional line class.

**Table C.5.13** Track Spring Constants per Rail (kN/mm)

| Track | Line class | Subgrade | Vertical | Longitudinal | Lateral | Note |
|---|---|---|---|---|---|---|
| Ballast | Conventional | Bridge/tunnel | 95.8 | 9.0 | 10.0 | PANDROL e-Clip (5 mm EVA pad, conventional; 10 mm rubber pad, high-speed) |
| Ballast | Conventional | Embankment | 41.8 | 9.0 | 10.0 | |
| Ballast | High-speed | Bridge/tunnel | 50.7 | 9.0 | 10.0 | |
| Ballast | High-speed | Embankment | 33.1 | 9.0 | 10.0 | |
| Concrete | Conventional/high-speed | Bridge/tunnel/embankment | 61.1 | 39.0 | 10.0 | PANDROL SFC |

- Vertical: for ballast track from the three-layer model of Zhai et al.; for concrete track from test values by the method of the specification for performance tests of rail fastening systems (Korea Rail Network Authority, 2002).
- Longitudinal: the longitudinal track resistance under train load of UIC 774-3, used in rail stability analyses of continuous welded rail (Figure C.5.13).
- Lateral: from measured lateral force over displacement.

![](../../Case-Studies/media/C.5.13.png)
**Figure C.5.13** Longitudinal Track Resistance against Rail Displacement by Track Type and Train Loading (UIC 774-3)

**Table C.5.14** Track Spring Damping Coefficients per Rail (kN·s/m)

| Track | Line class | Subgrade | Vertical | Longitudinal | Lateral | Supported mass (t) |
|---|---|---|---|---|---|---|
| Ballast | Conventional | Bridge/tunnel | 99.36 | 30.45 | 32.10 | 0.161 |
| Ballast | Conventional | Embankment | 65.59 | 30.45 | 32.10 | 0.161 |
| Ballast | High-speed | Bridge/tunnel | 77.93 | 32.82 | 34.59 | 0.187 |
| Ballast | High-speed | Embankment | 62.92 | 32.82 | 34.59 | 0.187 |
| Concrete | Conventional/high-speed | Bridge/tunnel/embankment | 19.53 | 15.60 | 7.90 | 0.039 |

The supported mass includes only the rail and, for ballast track, the sleeper; the damping ratios are assumed to be 40 % for ballast track and 20 % for concrete track.

## Finite Element Model

This section turns the data above into the input files. The four inputs share one structure; the 30 m bridge is described, with the different values of the 35 m bridge in parentheses.

### Coordinates and Bridge

$x$ runs along the bridge, with one bearing line at $x=0$ and the other at $x=29.0$ (33.9) m. $y$ runs across, with one slab edge at $y=0$ and the other at $y=10.9\,\mathrm{m}$; $z$ points up, with the slab mid-surface at $z=0$.

- Slab nodes: 25 lines across the bridge. Node $100k+i$ ($k=0,\dots,24$) has $y$ = 0, 0.5, 1.0, 1.45, 1.9, 2.42, 2.93, 3.45, 3.87, 4.28, 4.7, 5.075, 5.45, 5.825, 6.2, 6.62, 7.03, 7.45, 7.97, 8.48, 9.0, 9.45, 9.9, 10.4, 10.9 m, with node lines at the girders (1.45, 3.45, 5.45, 7.45, 9.45 m). Along the bridge, 4.15 m (4.10 m) from the bearing is divided into 8, the next 2.85 m (2.35 m) into 6 (5), the middle 15.0 m (21.0 m) into 30 (42), and the other side symmetrically, giving 59 (69) nodes (`*NCOPY`, `*NFILL`). The elements are S4F, grouped into `SlabMid` and `SlabSide` with the densities of Table C.5.10.
- Girder nodes: the nodes of the five girders (`G1` and so on) follow the $x$ division of the slab at $z=-1.24$ ($-1.44$) m, half the slab thickness plus half the girder height below the slab mid-surface. The elements are B3D2H; the eight elements at each support (`GL`, `GR`, tapered) and the rest (`GC`) get the tapered and the uniform sections.
- Crossbeams: B3D2H elements between girder nodes, five at $x=0$, 7.0, 14.5, 22.0, 29.0 m for the 30 m bridge and six at $x=0$, 6.45, 13.45, 20.45, 27.45, 33.9 m for the 35 m bridge.
- Bearings: bearing nodes (`BCPoint`, 9001 to 9005 and 9101 to 9105) lie at the girder bottom, $z=-2.34$ ($-2.74$) m, linked to the girder end nodes with `BeamLink` (`Girder2BC`). The support conditions (`BC`) are X, Y, Z at the first girder and X, Z at the others on the $x=0$ side, and Y, Z at the first girder and Z at the others on the opposite side.
- Girders to slab: each girder node line (`GirderLine1` to `5`) is linked to the slab node line above it (`SlabLine1` to `5`) with `*Constraint, Type=BeamLink` (`Girder2Slab`). `BeamLink` constrains the two nodes to move as a rigid body including rotations, which represents the girder eccentricity.

### Node-To-Surface Constraint

With the track modeled, the nodes of sleepers at 600 mm or of TCL blocks of a given size can hardly coincide with the slab shell nodes. `*Constraint, Type=NodeToSurface` ties the track nodes to the surface of the slab elements instead (Figure C.5.14). The displacement of the projection Q of a node P on the surface is interpolated with the shape functions of that element, and the displacement of P in the given directions is set equal to it. Complex constraints may become over-constrained or make the choice of dependent degrees of freedom in the transformation method difficult; hfAnalyzer checks the linear independence of the constraints automatically (automatic over-constraint handling, see [C.8](C.8-FSSI-Over-Constraint.html)).

![](../../Case-Studies/media/C.5.14.png)
**Figure C.5.14** Node-To-Surface Constraint between a Node Set and a Surface

### Ballast Track Model

- Nodes: six points across each track under a sleeper (track 1: $y=2.1$, 2.55, 3.05, 3.55, 4.05, 4.5 m; track 2: 6.4, 6.85, 7.35, 7.85, 8.35, 8.8 m). This row is repeated 151 (177) times at 0.6 m from $x=-30.5$ ($-35.85$) m to form the ballast bottom nodes (`TrackBottom`, $z=0$), which are copied 0.15 m up to form the sleeper and rail nodes (`TrackTop`, $z=0.15$). The rails are at $y=2.55$, 4.05, 6.85, 8.35 m.
- Sleepers: in the 49 (57) rows on the bridge ($x=0.1$ to 28.9, 0.15 to 33.75 m), five B3D2H elements connect the six `TrackTop` points (`Sleeper`), with the section of Table C.5.12.
- Ballast springs: at every sleeper point on the bridge, a two-node `Spring` (`MCK` section) connects `TrackBottom` and `TrackTop`. The per-rail value is divided by the 1.2 m of the 2.4 m sleeper that each rail takes and multiplied by the tributary length of each point (Table C.5.15). The spring bottom nodes (`TrackBottomInBridge`) are tied to the middle slab surface (`SlabMid`) in X, Y, Z with `NodeToSurface` (`Ballast2Slab`).
- Embankment rail springs: rail nodes off the bridge are connected to the ground with `EarthSpring` (`RailSpringOutOfBridge`) with the embankment values (vertical 41.8 kN/mm, vertical damping 65.59 kN·s/m).
- Rails: B3D2H elements along the rail nodes of `TrackTop` (`Rail1` to `Rail4`) with the UIC 60 section. The rotation about the rail axis (RX) is fixed at all rail nodes (`BCRail`).

**Table C.5.15** Ballast Springs under One Sleeper of One Track (`MCK` Sections `Ballast1` to `Ballast6`)

| Point $y$ (m), track 1 | Tributary length (m) | Vertical (MN/m) | Longitudinal (MN/m) | Lateral (MN/m) | Vertical damping (kN·s/m) | Longitudinal damping (kN·s/m) | Lateral damping (kN·s/m) |
|---|---|---|---|---|---|---|---|
| 2.1 | 0.225 | 17.9625 | 1.6875 | 1.875 | 18.63 | 5.709 | 6.019 |
| 2.55 (rail) | 0.475 | 37.9208 | 3.5625 | 3.9583 | 39.33 | 12.053 | 12.706 |
| 3.05 | 0.5 | 39.9167 | 3.75 | 4.1667 | 41.4 | 12.688 | 13.375 |
| 3.55 | 0.5 | 39.9167 | 3.75 | 4.1667 | 41.4 | 12.688 | 13.375 |
| 4.05 (rail) | 0.475 | 37.9208 | 3.5625 | 3.9583 | 39.33 | 12.053 | 12.706 |
| 4.5 | 0.225 | 17.9625 | 1.6875 | 1.875 | 18.63 | 5.709 | 6.019 |
| Sum | 2.4 | 191.6 | 18.0 | 20.0 | 198.72 | 60.9 | 64.2 |

The sums equal the values of two rails (twice Tables C.5.13 and C.5.14).

### Concrete Track Model

- TCL: each track has blocks 2.8 m wide ($y=1.9$ to 4.7 and 6.2 to 9.0 m), separated along the bridge. A block is divided into 16 C3D8 elements along the bridge, 6 across and 3 in height (0.12 m each, $z=0.14$ to 0.50 m). The block lengths are 7.0 + 7.5 + 7.5 + 7.0 m (four blocks) for the 30 m bridge and 6.45 + 7.0 + 7.0 + 7.0 + 6.45 m (five blocks) for the 35 m bridge.
- TCL to slab: the block bottom nodes (`TCL1`) are tied to the middle slab surface in Z, and four nodes per block on the track center line ($y=3.3$, 7.6 m, shear keys, `ShearKey`) in X and Y (`TCL2Slab`).
- Rails and supports: rail nodes at $z=0.6\,\mathrm{m}$ and 0.65 m spacing run from $x=-32.3$ to 61.3 ($-36.35$ to 70.25) m. For each of the 45 (53) rail nodes on the bridge, a support node 0.1 m below (`Sleeper`, on the TCL top at $z=0.5\,\mathrm{m}$) is tied to the TCL top (`TCLTop`) in X, Y, Z (`Rail2TCL`) and connected to the rail with a two-node `Spring` (`RailSpringInBridge`). Rail nodes off the bridge are supported by `EarthSpring` (`RailSpringOutOfBridge`). Both use the concrete-track values (vertical 61.1 kN/mm and so on).

### Output Points and Sensor

The responses are output at the slab nodes of the middle section (Figure C.5.15). E1 and E2 are the slab edges ($y=0$, 10.9 m) and L is the point under track 1, which the train runs on ($y=2.42\,\mathrm{m}$). For the 30 m bridges the section is at $x=15.0\,\mathrm{m}$, 0.5 m from the middle crossbeam at $x=14.5$ m (nodes 31, 531, 2431 of the node set `MIDDLE`); for the 35 m bridges it is the middle, $x=16.95\,\mathrm{m}$ (nodes 35, 535, 2435). The twist is computed by `*Sensor, Type=TrackTwist` on the two rails of the loaded track (`Rail1`, `Rail2`), moving a 3 m long rectangle in steps of 0.5 m.

![](../../Case-Studies/media/C.5.15.png)
**Figure C.5.15** Middle Section and the Response Points E1, L and E2

![](../../Case-Studies/media/C.5.16.png)
**Figure C.5.16** Models of the 30 m Bridge in hfStudio with (a) Ballast Track and (b) Concrete Track, Colored by Section

## Load

The 46 axles of a 20-car KTX (2 power cars, 2 motorized coaches, 16 coaches) are moving point loads of $17\,\mathrm{t}=166.77\,\mathrm{kN}$ (Figure C.5.17, `KTX.inp`). The distances from the first axle are as follows, 380.18 m to the last axle.

**Table C.5.16** Axle Positions of the KTX behind the First Axle (m)

| Part | Axle positions |
|---|---|
| Front power car | 0, 3.00, 14.00, 17.00 |
| Front bogie of the motorized coach | 20.29, 23.29 |
| 18 articulated bogies (18.7 m apart, axles 3.0 m apart) | 38.99, 41.99, 57.69, 60.69, …, 356.89, 359.89 |
| Rear bogie of the motorized coach | 363.18, 366.18 |
| Rear power car | 377.18, 380.18 |

![](../../Case-Studies/media/C.5.17.png)
**Figure C.5.17** Axle Arrangement of the 20-Car KTX

The moving load is the Direct form of `*Load, Type=LineMoving`. With the speed and two rail element sets in the first dataline, each axle load is split equally between the rails. The load reference point is the start of the rail element set ($x=-30.5$ m and so on), and each axle lies at distance $s$ from it. The dynamic analysis loads only track 1, regardless of the number of tracks.

```
*Load, Type=LineMoving, Name=Moving
 <S>, Rail1, Rail2
  0.00, 0., 0., 0, 0, -166770
 -3.00, 0., 0., 0, 0, -166770
-14.00, 0., 0., 0, 0, -166770
 ...
```

## Analysis Method

### Analysis Steps

For each bridge a natural frequency analysis, a quasi-static moving load analysis at 0 km/h and the dynamic analyses at each speed are run. Each step activates the following element sets and constraints (`BCAtGirder`, defined in the input, is not used).

**Table C.5.17** Activated Element Sets and Constraints

| Track | `*Activate, Type=Element` | `*Activate, Type=Constraint` |
|---|---|---|
| Ballast | `Slab, Girder, CB, Sleeper, Rail, RailSpringOutOfBridge, Ballast` | `BC, BCRail, Girder2Slab, Girder2BC, Ballast2Slab` |
| Concrete | `Slab, Girder, CB, TCL, Rail, RailSpring` | `BC, BCRail, Girder2Slab, Girder2BC, TCL2Slab, Rail2TCL` |

- Natural frequencies: `*Step, Type=Frequency` computes 20 modes of the whole model, with the rails extended over the embankments.
- 0 km/h: `*Step, Type=Static, Quasi` (`TUnit=s`) moves the load 500 m at 20 m/s (`Uniform, 0.01, 2500`). The quasi-static analysis has no inertia, so the result is the static response regardless of the speed.
- Dynamic analyses: `*Step, Type=Dynamic` integrates the matrices of the whole dynamic system directly in time with HHT (`*TimeIntegration, Type=HHT`, $\alpha=-0.05$). Direct integration instead of mode superposition captures the local effects of higher modes of the bridge.

### Element Size, Analysis Time and Time Increment

The element size is about $l_e=0.5\,\mathrm{m}$, fine enough for the beam members. The analysis time lets the bridge vibrate freely for a while after the train has left it:

$$
T=\frac{L_{total}}{v}=\frac{L_{train}+L_{bridge}+\alpha}{v}
$$

where $L_{train}$ is the train length, $L_{bridge}$ the bridge length and $\alpha$ a margin for free vibration. This case study uses $L_{total}=500\,\mathrm{m}$ from the load reference point; after the last axle has left the bridge, the train runs about 60 m further for the 30 m bridges and about 50 m for the 35 m bridges.

The time increment satisfies both the Railway Design Standard (2011), which requires a moving load to hit each element at least three times and at least five modes to be represented, and EUROCODE, which requires the band up to the largest of 30 Hz, $1.5f_1$ and $f_3$:

$$
\Delta t=\min\left(\frac{l_e}{3v},\ \frac{1}{2f_{max}}\right),\qquad f_{max}=\max(30,\ 1.5f_1,\ f_3)
$$

The first term makes a load hit each element at least three times for numerical stability; the second makes $f_{max}$ the cut-off frequency. These bridges have $f_{max}=30\,\mathrm{Hz}$, so $1/(2f_{max})=1/60\,\mathrm{s}$. For a speed $V$ in km/h, $l_e/3v=0.6/V$, so from $V\ge36\,\mathrm{km/h}$ $\Delta t=0.6/V$ and the number of increments is $N=T/\Delta t=3000$; at 10, 20 and 30 km/h $\Delta t=1/60\,\mathrm{s}$ and $N=10800$, 5400 and 3600. The acceleration histories are not low-pass filtered; the time increment only makes them represent the band up to at least 30 Hz.

### Speeds

The Railway Design Standard (2011) requires speeds up to 1.1 times the design speed at 10 km/h intervals including the resonance speeds. This case study analyzes 0 km/h (quasi-static) and 10 to 420 km/h at 10 km/h intervals, plus the secondary and primary resonance speeds of the first bending and torsion modes, 47 speeds per bridge.

**Table C.5.18** Resonance Speeds and Time Increments ($N=3000$)

| Bridge | Case | $V$ (km/h) | $v$ (m/s) | $\Delta t$ (s) |
|---|---|---|---|---|
| `IPC30L2B` | Secondary bending / secondary torsion / primary bending / primary torsion | 150.3 / 202.4 / 300.6 / 404.8 | 41.751 / 56.219 / 83.502 / 112.438 | 0.003992 / 0.002965 / 0.001996 / 0.001482 |
| `IPC30L2C` | Secondary bending / secondary torsion / primary bending / primary torsion | 159.1 / 194.3 / 318.2 / 388.6 | 44.192 / 53.973 / 88.384 / 107.946 | 0.003771 / 0.003088 / 0.001886 / 0.001544 |
| `IPC35L2B` | Secondary bending / secondary torsion / primary bending / primary torsion | 130.2 / 170.3 / 260.5 / 340.7 | 36.180 / 47.318 / 72.360 / 94.636 | 0.004607 / 0.003522 / 0.002303 / 0.001761 |
| `IPC35L2C` | Secondary bending / secondary torsion / primary bending / primary torsion | 137.6 / 161.2 / 275.3 / 322.4 | 38.235 / 44.771 / 76.471 / 89.542 | 0.004359 / 0.003723 / 0.002179 / 0.001861 |

### Damping

Following the Railway Design Standard (2011), Rayleigh damping with the 1 % lower limit for PSC structures of 20 m span or more is used (Table C.5.3). The coefficients of $C=\alpha M+\beta K$ give the damping ratio $\xi$ at the first bending frequency $f_1$ and at the first torsion frequency $f_2$, which also governs the response:

$$
\alpha=\frac{2\xi\,\omega_1\omega_2}{\omega_1+\omega_2},\qquad \beta=\frac{2\xi}{\omega_1+\omega_2},\qquad \omega_i=2\pi f_i
$$

The input is `Equivalent, f1, f2, 0.01, 0.01` of `*RayleighDamping`, with the first and second frequencies of Table C.5.19 for each bridge. The damping of the track springs (Table C.5.14) adds to the Rayleigh damping.

### Input

The dynamic driver `ballast.inp` is shown below; `concrete.inp` differs only in the activation lists (Table C.5.17). The bridge is chosen with the `*Parameter` names `IPC30` and `IPC35`, and the values of each speed are overridden with `-p`.

```
*Parameter, Name=IPC30, "<R>=IPC30L2B, <F1>=4.46535, <F2>=6.01275, <V>=300.6, <S>=83.502045, <DT>=0.001995959, <N>=3000", Default
*Parameter, Name=IPC35, "<R>=IPC35L2B, <F1>=3.8695, <F2>=5.06075, <V>=260.5, <S>=72.35965, <DT>=0.002303309, <N>=3000"

*Include, File=<R>.inp
*Include, File=KTX.inp

*Step, Type=Dynamic, Name=DYN
 Uniform, <DT>, <N>
*TimeIntegration, Type=HHT
*Activate, Type=Element
 Slab, Girder, CB, Sleeper, Rail, RailSpringOutOfBridge, Ballast
*Activate, Type=Constraint
 BC, BCRail, Girder2Slab, Girder2BC, Ballast2Slab
*Activate, Type=Load
 Moving
*RayleighDamping
 Equivalent, <F1>, <F2>, 0.01, 0.01

*History, Name=<R>/Track-<V>
 DYN
 Track
*History, Name=<R>/MidD-<V>
 DYN
 D.Z@MIDDLE
*History, Name=<R>/MidA-<V>
 DYN
 A.Z@MIDDLE
```

There is no field output (`*Output`), only histories; storing the field output of all 3000 increments would make the HDB of one analysis several GB.

## Results

### Natural Frequencies

The natural frequencies of all four bridges agree with the re-analysis to the digits shown. The first mode is bending and the second torsion. The concrete track adds the stiffness of the TCL layer and the longitudinal stiffness of the track springs, so its bending frequencies are somewhat higher than those of the ballast track; the order of the bending and torsion modes is the same. The first bending frequencies, 4.47 and 4.73 Hz for the 30 m bridges and 3.87 and 4.09 Hz for the 35 m bridges, all exceed the lower limit of Figure C.5.1 ($23.58L^{-0.592}$, 3.21 Hz at 29.0 m and 2.93 Hz at 33.9 m).

**Table C.5.19** Natural Frequencies (Hz); KTX Resonance Speeds $f\,d$ (km/h) in Parentheses

| Mode | `IPC30L2B` | `IPC30L2C` | `IPC35L2B` | `IPC35L2C` | Shape |
|---|---|---|---|---|---|
| 1 | 4.46535 (300.6) | 4.72644 (318.2) | 3.8695 (260.5) | 4.08934 (275.3) | First bending |
| 2 | 6.01275 (404.8) | 5.77252 (388.6) | 5.06075 (340.7) | 4.78836 (322.4) | First torsion |
| 3 | 11.0354 | 10.6916 | 9.8724 | 9.52912 | Second torsion |
| 4 | 14.9284 | 15.422 | 12.9587 | 13.3992 | Second bending |
| 5 | 17.2614 | 17.4459 | 14.5723 | 14.6756 | |
| 6 | 21.1168 | 20.7857 | 20.0473 | 19.7632 | |
| 7 | 22.9944 | 23.4576 | 20.1337 | 20.448 | |
| 8 | 26.8593 | 27.0097 | 25.4372 | 25.5536 | |

![](../../Case-Studies/media/C.5.18.png)
**Figure C.5.18** Mode Shapes of the 30 m Bridge with Ballast Track (Re-Analysis)

![](../../Case-Studies/media/C.5.19.png)
**Figure C.5.19** Mode Shapes of the 30 m Bridge with Concrete Track (Re-Analysis)

![](../../Case-Studies/media/C.5.20.png)
**Figure C.5.20** Mode Shapes of the 35 m Bridge with Ballast Track (Re-Analysis)

![](../../Case-Studies/media/C.5.21.png)
**Figure C.5.21** Mode Shapes of the 35 m Bridge with Concrete Track (Re-Analysis)

### Maximum Responses by Speed

The deflections and twist at 0 km/h agree with the re-analysis for all four bridges. In the dynamic analyses of the two ballast-track bridges and the 30 m concrete-track bridge, the deflections and twist at every speed agree with the re-analysis within 0.11 %. The accelerations differ by less than 1 % at the slab edges E1 and E2 and by up to 6 % at the load point L, but the large differences occur at speeds where the acceleration itself is small, and the maximum of each bridge agrees within 0.2 %. The differences of the 35 m concrete-track bridge (up to 4 % in acceleration and 1.2 % in deflection) come from the damping frequencies (see [Differences from the Re-Analysis](#differences)). The values of all speeds are in the [appendix](#appendix).

![](../../Case-Studies/media/C.5.22.png)
**Figure C.5.22** Maximum Responses of the Middle Section against Speed: (a) 30 m Span and (b) 35 m Span; Circles Are the Re-Analysis

### Check against the Criteria

**Table C.5.20** Maximum Responses up to 420 km/h and the Criteria (Speed of the Maximum in Parentheses, km/h)

| Bridge | Acceleration (m/s²) | Re-analysis | Criterion | Deflection (mm) | Re-analysis | Criterion | Twist (mm/3m) | Re-analysis | Criterion |
|---|---|---|---|---|---|---|---|---|---|
| `IPC30L2B` | 1.478 (410) | 1.480 | 3.434 | 4.001 (390) | 4.001 | 18.13 | 0.129 (404.8) | 0.129 | 1.2 |
| `IPC30L2C` | 1.897 (388.6) | 1.898 | 4.905 | 4.097 (388.6) | 4.098 | 18.13 | 0.182 (388.6) | 0.182 | 1.2 |
| `IPC35L2B` | 2.752 (260.5) | 2.752 | 3.434 | 7.428 (260.5) | 7.428 | 19.37 | 0.158 (340) | 0.158 | 1.2 |
| `IPC35L2C` | 2.786 (275.3) | 2.739 | 4.905 | 6.754 (275.3) | 6.692 | 19.37 | 0.238 (322.4) | 0.238 | 1.2 |

All four bridges satisfy the three criteria up to 420 km/h, which is the judgment of the re-analysis. The item closest to its criterion is the acceleration of the 35 m ballast-track bridge, at 80 % of the criterion. The deflections stay below 40 % and the twist below 20 % of their criteria.

### Responses at the Resonance Speeds

The cancellation spans explain the responses. In the 30 m bridges the deflection at the primary resonance speed of the first bending mode (300.6, 318.2 km/h) is only 1.17 times the static deflection, and the deflection is larger at the secondary resonance speed (150.3, 159.1 km/h). The maximum acceleration occurs near the primary resonance speed of the first torsion mode (388.6 to 410 km/h). In the 35 m bridges the response is largest at the primary resonance speed of the first bending mode (260.5, 275.3 km/h), where the deflection is 2.2 to 2.3 times the static deflection and 1.6 to 1.9 times the maximum deflection of the 30 m bridge with the same track. For both spans the twist is largest near the primary resonance speed of the first torsion mode.

**Table C.5.21** Maximum Responses at the Resonance Speeds (Largest of E1, L and E2)

| Bridge | Case | $V$ (km/h) | Acceleration (m/s²) | Deflection (mm) | Twist (mm/3m) |
|---|---|---|---|---|---|
| `IPC30L2B` | Static | 0 | - | 2.742 | 0.080 |
| `IPC30L2B` | Secondary bending | 150.3 | 0.864 | 3.725 | 0.081 |
| `IPC30L2B` | Secondary torsion | 202.4 | 0.816 | 3.336 | 0.100 |
| `IPC30L2B` | Primary bending | 300.6 | 1.049 | 3.197 | 0.084 |
| `IPC30L2B` | Primary torsion | 404.8 | 1.369 | 3.660 | 0.129 |
| `IPC30L2C` | Static | 0 | - | 2.582 | 0.104 |
| `IPC30L2C` | Secondary bending | 159.1 | 0.889 | 3.510 | 0.106 |
| `IPC30L2C` | Secondary torsion | 194.3 | 0.824 | 3.200 | 0.144 |
| `IPC30L2C` | Primary bending | 318.2 | 1.035 | 3.031 | 0.122 |
| `IPC30L2C` | Primary torsion | 388.6 | 1.897 | 4.097 | 0.182 |
| `IPC35L2B` | Static | 0 | - | 3.241 | 0.079 |
| `IPC35L2B` | Secondary bending | 130.2 | 0.296 | 3.641 | 0.081 |
| `IPC35L2B` | Secondary torsion | 170.3 | 0.305 | 3.345 | 0.082 |
| `IPC35L2B` | Primary bending | 260.5 | 2.752 | 7.428 | 0.084 |
| `IPC35L2B` | Primary torsion | 340.7 | 1.697 | 4.300 | 0.158 |
| `IPC35L2C` | Static | 0 | - | 3.083 | 0.106 |
| `IPC35L2C` | Secondary bending | 137.6 | 0.276 | 3.442 | 0.109 |
| `IPC35L2C` | Secondary torsion | 161.2 | 0.288 | 3.334 | 0.118 |
| `IPC35L2C` | Primary bending | 275.3 | 2.786 | 6.754 | 0.114 |
| `IPC35L2C` | Primary torsion | 322.4 | 1.977 | 4.199 | 0.238 |

Figure C.5.23 shows the maximum deflection and acceleration of the 25 slab nodes of the middle section across the width at the secondary bending, primary bending and primary torsion resonance speeds. The deflection is largest on the loaded side (E1) and decreases toward the other edge (E2). At the bending resonance speed the acceleration of the 35 m bridges is nearly uniform across the width, governed by the bending mode; at the torsion resonance speed it is large at both edges and small in the middle, governed by the torsion mode.

![](../../Case-Studies/media/C.5.23.png)
**Figure C.5.23** Maximum Deflection and Acceleration across the Middle Section at the Secondary Bending, Primary Bending and Primary Torsion Resonance Speeds; Gray Lines Mark E1, L and E2

The histories of the load point L at the primary bending resonance speed (Figure C.5.24) show that the vibration amplitude of the 30 m bridges stays nearly constant while the train passes, and that of the 35 m bridges grows with every coach.

![](../../Case-Studies/media/C.5.24.png)
**Figure C.5.24** Deflection and Acceleration of the Load Point L at the Primary Resonance Speed of the First Bending Mode

## Differences from the Re-Analysis { #differences }

- The concrete-track analyses of the re-analysis set the two Rayleigh damping frequencies to 4.79257 Hz and 5.94324 Hz for both spans. This case study uses the first bending and torsion frequencies of each bridge. Recomputing the 35 m concrete-track bridge at its bending resonance speed of 275.3 km/h with the frequencies of the re-analysis gives an acceleration of 2.7392 m/s² and a deflection of 6.692 mm, the values of the re-analysis. The first bending frequency (4.089 Hz) lies below the frequencies at which the damping ratio was set to 1 %, so the re-analysis gave this mode more than 1 % damping.
- The re-analysis compared the deck acceleration of the concrete track with the ballast-track criterion $0.35g$. The criterion of the Railway Design Standard (2011) for concrete track is $0.5g$. Either criterion leads to the same judgment.
- The time increment formula of the re-analysis reads $f_{max}=\max(30,1.5f_1,f_5)$, whereas the EUROCODE band goes up to $f_3$. For these bridges $f_{max}=30\,\mathrm{Hz}$ either way, so the time increment is the same.
- The inputs of the re-analysis gave the analysis time (s) as the second value of `Uniform`; the current hfAnalyzer takes the number of increments, so it is now `<N>`.

## Input Files and Running

The inputs are in `Examples/C.5 High-Speed Railway Concrete Girder Bridge`.

**Table C.5.22** Input Files

| File | Contents |
|---|---|
| `IPC30L2B.inp`, `IPC35L2B.inp` | 30 m and 35 m bridges with ballast track |
| `IPC30L2C.inp`, `IPC35L2C.inp` | 30 m and 35 m bridges with concrete track |
| `IPCSection.inp` | Girder section meshes (generated from `IPC.sec`) |
| `KTX.inp` | Moving loads of the 46 KTX axles |
| `ballast-static.inp`, `concrete-static.inp` | Natural frequencies and the quasi-static case at 0 km/h |
| `ballast.inp`, `concrete.inp` | Dynamic analyses |
| `run-all.bat` | The 188 analyses of the four bridges |

Copy the inputs to a working folder, create subfolders named after the bridges, then run.

```bat
hfAnalyzer ballast-static.inp -p "IPC30" -o "IPC30L2B/IPC30L2B-static" -n 4 -s
hfAnalyzer ballast.inp -p "IPC30:<V>=300.6, <S>=83.502045, <DT>=0.001995959, <N>=3000" -o "IPC30L2B/IPC30L2B-300.6" -n 4 -s
```

The results are written to the subfolder as `FRQ.prn` (natural frequencies), `MidD-<V>.csv` (vertical deflections of the 25 nodes of the middle section), `MidA-<V>.csv` (vertical accelerations) and `Track-<V>.csv` (twist). `run-all.bat` runs the 188 analyses of the four bridges in turn; give a bridge name, as in `run-all.bat IPC35L2B`, to run only that bridge. With the four bridges run at the same time with `-n 4`, one speed of 3000 increments took about 2 minutes for the ballast track and 2 to 3 minutes for the concrete track, and the whole set took about 2 hours 40 minutes. `Result/ipc-bridge-results.xlsx` holds the natural frequencies, the maximum responses by speed, the values of the re-analysis, and the transverse distributions and histories at the resonance speeds.

## Appendix: Maximum Responses by Speed { #appendix }

Maximum vertical acceleration (m/s²) and deflection (mm) at E1, L and E2 of the middle section, and maximum twist (mm/3m) of the loaded track.

??? note "`IPC30L2B` (30 m, ballast track)"

    **Table C.5.23** Peak responses by speed for the IPC30L2B ballasted bridge

    | Speed (km/h) | Acc. E1 | Acc. L | Acc. E2 | Defl. E1 | Defl. L | Defl. E2 | Twist |
    |---|---|---|---|---|---|---|---|
    | 0 | 0.000 | 0.000 | 0.000 | 2.742 | 2.361 | 0.893 | 0.080 |
    | 10 | 0.001 | 0.001 | 0.000 | 2.742 | 2.362 | 0.894 | 0.080 |
    | 20 | 0.003 | 0.003 | 0.001 | 2.744 | 2.363 | 0.894 | 0.080 |
    | 30 | 0.006 | 0.006 | 0.004 | 2.745 | 2.364 | 0.895 | 0.080 |
    | 40 | 0.016 | 0.017 | 0.012 | 2.749 | 2.364 | 0.903 | 0.080 |
    | 50 | 0.077 | 0.073 | 0.070 | 2.816 | 2.427 | 0.924 | 0.080 |
    | 60 | 0.117 | 0.110 | 0.118 | 2.841 | 2.456 | 0.979 | 0.080 |
    | 70 | 0.084 | 0.060 | 0.083 | 2.766 | 2.372 | 0.910 | 0.080 |
    | 80 | 0.131 | 0.104 | 0.125 | 2.814 | 2.408 | 0.964 | 0.083 |
    | 90 | 0.052 | 0.057 | 0.047 | 2.747 | 2.358 | 0.909 | 0.080 |
    | 100 | 0.123 | 0.100 | 0.111 | 2.751 | 2.377 | 0.925 | 0.080 |
    | 110 | 0.098 | 0.110 | 0.094 | 2.806 | 2.412 | 0.964 | 0.081 |
    | 120 | 0.140 | 0.151 | 0.132 | 2.805 | 2.425 | 0.986 | 0.081 |
    | 130 | 0.126 | 0.135 | 0.106 | 2.752 | 2.366 | 0.957 | 0.080 |
    | 140 | 0.232 | 0.214 | 0.175 | 2.821 | 2.440 | 1.028 | 0.081 |
    | 150 | 0.833 | 0.874 | 0.835 | 3.717 | 3.316 | 1.850 | 0.081 |
    | 150.3 | 0.830 | 0.864 | 0.832 | 3.725 | 3.320 | 1.850 | 0.081 |
    | 160 | 0.273 | 0.305 | 0.308 | 2.955 | 2.558 | 1.021 | 0.080 |
    | 170 | 0.190 | 0.229 | 0.214 | 2.843 | 2.452 | 1.018 | 0.081 |
    | 180 | 0.145 | 0.217 | 0.211 | 2.822 | 2.435 | 0.986 | 0.082 |
    | 190 | 0.263 | 0.271 | 0.269 | 2.850 | 2.462 | 0.985 | 0.085 |
    | 200 | 0.708 | 0.533 | 0.682 | 3.207 | 2.680 | 1.235 | 0.098 |
    | 202.4 | 0.816 | 0.570 | 0.764 | 3.336 | 2.745 | 1.206 | 0.100 |
    | 210 | 0.518 | 0.482 | 0.425 | 3.119 | 2.651 | 1.108 | 0.085 |
    | 220 | 0.520 | 0.589 | 0.406 | 3.000 | 2.572 | 1.173 | 0.082 |
    | 230 | 0.467 | 0.472 | 0.418 | 2.994 | 2.571 | 1.235 | 0.080 |
    | 240 | 0.429 | 0.574 | 0.385 | 3.030 | 2.634 | 1.292 | 0.079 |
    | 250 | 0.373 | 0.598 | 0.383 | 3.085 | 2.696 | 1.342 | 0.080 |
    | 260 | 0.460 | 0.644 | 0.442 | 3.196 | 2.772 | 1.383 | 0.081 |
    | 270 | 0.538 | 0.704 | 0.472 | 3.281 | 2.849 | 1.413 | 0.083 |
    | 280 | 0.529 | 0.722 | 0.469 | 3.289 | 2.852 | 1.432 | 0.084 |
    | 290 | 0.711 | 0.838 | 0.644 | 3.477 | 3.044 | 1.578 | 0.085 |
    | 300 | 0.944 | 0.854 | 1.045 | 3.197 | 2.833 | 1.623 | 0.084 |
    | 300.6 | 0.924 | 0.816 | 1.049 | 3.197 | 2.833 | 1.624 | 0.084 |
    | 310 | 0.632 | 0.789 | 0.578 | 3.201 | 2.825 | 1.435 | 0.082 |
    | 320 | 0.766 | 0.937 | 0.516 | 3.410 | 2.943 | 1.418 | 0.086 |
    | 330 | 0.846 | 1.016 | 0.609 | 3.272 | 2.795 | 1.395 | 0.089 |
    | 340 | 0.848 | 1.030 | 0.649 | 3.559 | 3.085 | 1.368 | 0.086 |
    | 350 | 0.811 | 0.961 | 0.672 | 3.294 | 2.814 | 1.338 | 0.090 |
    | 360 | 0.805 | 1.075 | 0.703 | 3.590 | 3.094 | 1.305 | 0.090 |
    | 370 | 0.993 | 1.187 | 0.990 | 3.522 | 3.058 | 1.497 | 0.093 |
    | 380 | 0.935 | 1.075 | 0.902 | 3.387 | 2.849 | 1.299 | 0.099 |
    | 390 | 1.418 | 1.470 | 1.194 | 4.001 | 3.383 | 1.527 | 0.109 |
    | 400 | 1.443 | 1.434 | 1.370 | 3.817 | 3.142 | 1.626 | 0.126 |
    | 404.8 | 1.369 | 1.331 | 1.326 | 3.660 | 2.968 | 1.377 | 0.129 |
    | 410 | 1.292 | 1.329 | 1.478 | 3.640 | 3.003 | 1.540 | 0.123 |
    | 420 | 1.384 | 1.384 | 1.372 | 3.696 | 3.239 | 1.704 | 0.092 |

??? note "`IPC30L2C` (30 m, concrete track)"

    **Table C.5.24** Peak responses by speed for the IPC30L2C concrete-track bridge

    | Speed (km/h) | Acc. E1 | Acc. L | Acc. E2 | Defl. E1 | Defl. L | Defl. E2 | Twist |
    |---|---|---|---|---|---|---|---|
    | 0 | 0.000 | 0.000 | 0.000 | 2.582 | 2.145 | 0.539 | 0.104 |
    | 10 | 0.000 | 0.000 | 0.000 | 2.582 | 2.145 | 0.539 | 0.104 |
    | 20 | 0.002 | 0.001 | 0.001 | 2.583 | 2.145 | 0.539 | 0.104 |
    | 30 | 0.005 | 0.004 | 0.002 | 2.585 | 2.147 | 0.540 | 0.104 |
    | 40 | 0.011 | 0.011 | 0.008 | 2.588 | 2.148 | 0.542 | 0.104 |
    | 50 | 0.040 | 0.037 | 0.035 | 2.602 | 2.163 | 0.560 | 0.104 |
    | 60 | 0.087 | 0.072 | 0.088 | 2.620 | 2.175 | 0.592 | 0.104 |
    | 70 | 0.058 | 0.057 | 0.059 | 2.597 | 2.153 | 0.579 | 0.105 |
    | 80 | 0.132 | 0.124 | 0.121 | 2.677 | 2.235 | 0.609 | 0.104 |
    | 90 | 0.049 | 0.042 | 0.045 | 2.584 | 2.149 | 0.562 | 0.103 |
    | 100 | 0.097 | 0.065 | 0.069 | 2.596 | 2.151 | 0.547 | 0.107 |
    | 110 | 0.079 | 0.058 | 0.039 | 2.606 | 2.164 | 0.577 | 0.105 |
    | 120 | 0.121 | 0.106 | 0.086 | 2.643 | 2.201 | 0.605 | 0.105 |
    | 130 | 0.128 | 0.117 | 0.106 | 2.619 | 2.181 | 0.605 | 0.106 |
    | 140 | 0.134 | 0.114 | 0.097 | 2.599 | 2.155 | 0.577 | 0.105 |
    | 150 | 0.292 | 0.253 | 0.223 | 2.662 | 2.227 | 0.682 | 0.105 |
    | 159.1 | 0.889 | 0.878 | 0.875 | 3.510 | 3.055 | 1.449 | 0.106 |
    | 160 | 0.814 | 0.795 | 0.831 | 3.463 | 3.000 | 1.373 | 0.106 |
    | 170 | 0.241 | 0.220 | 0.320 | 2.744 | 2.305 | 0.649 | 0.106 |
    | 180 | 0.215 | 0.194 | 0.301 | 2.611 | 2.196 | 0.641 | 0.109 |
    | 190 | 0.435 | 0.259 | 0.511 | 2.776 | 2.260 | 0.776 | 0.124 |
    | 194.3 | 0.824 | 0.512 | 0.760 | 3.200 | 2.509 | 1.038 | 0.144 |
    | 200 | 0.447 | 0.298 | 0.338 | 2.865 | 2.333 | 0.692 | 0.117 |
    | 210 | 0.421 | 0.321 | 0.228 | 2.764 | 2.285 | 0.683 | 0.109 |
    | 220 | 0.485 | 0.393 | 0.315 | 2.851 | 2.376 | 0.730 | 0.108 |
    | 230 | 0.489 | 0.415 | 0.377 | 2.906 | 2.430 | 0.773 | 0.106 |
    | 240 | 0.456 | 0.410 | 0.405 | 2.945 | 2.464 | 0.812 | 0.107 |
    | 250 | 0.490 | 0.476 | 0.447 | 3.008 | 2.517 | 0.848 | 0.109 |
    | 260 | 0.531 | 0.482 | 0.510 | 3.085 | 2.580 | 0.878 | 0.111 |
    | 270 | 0.583 | 0.525 | 0.539 | 3.115 | 2.598 | 0.902 | 0.114 |
    | 280 | 0.574 | 0.518 | 0.482 | 3.091 | 2.565 | 0.918 | 0.116 |
    | 290 | 0.634 | 0.578 | 0.452 | 3.143 | 2.618 | 0.926 | 0.116 |
    | 300 | 0.583 | 0.555 | 0.520 | 3.091 | 2.587 | 0.927 | 0.113 |
    | 310 | 0.915 | 0.807 | 0.751 | 3.356 | 2.871 | 1.225 | 0.113 |
    | 318.2 | 1.035 | 0.916 | 0.913 | 3.031 | 2.569 | 1.255 | 0.122 |
    | 320 | 0.882 | 0.784 | 0.848 | 3.034 | 2.570 | 1.193 | 0.121 |
    | 330 | 0.610 | 0.593 | 0.470 | 3.054 | 2.572 | 0.892 | 0.123 |
    | 340 | 0.743 | 0.678 | 0.469 | 3.242 | 2.694 | 0.869 | 0.121 |
    | 350 | 0.664 | 0.645 | 0.573 | 3.058 | 2.561 | 0.844 | 0.125 |
    | 360 | 1.044 | 0.914 | 0.778 | 3.485 | 2.878 | 0.896 | 0.132 |
    | 370 | 0.868 | 0.708 | 0.847 | 3.238 | 2.619 | 0.985 | 0.139 |
    | 380 | 1.474 | 1.137 | 1.103 | 3.774 | 2.995 | 1.090 | 0.170 |
    | 388.6 | 1.897 | 1.447 | 1.808 | 4.097 | 3.253 | 1.641 | 0.182 |
    | 390 | 1.852 | 1.406 | 1.845 | 4.050 | 3.211 | 1.663 | 0.181 |
    | 400 | 1.322 | 0.832 | 1.286 | 3.093 | 2.459 | 1.236 | 0.145 |
    | 410 | 1.137 | 0.916 | 1.103 | 3.398 | 2.875 | 1.227 | 0.121 |
    | 420 | 1.372 | 1.054 | 1.451 | 3.563 | 2.932 | 1.364 | 0.140 |

??? note "`IPC35L2B` (35 m, ballast track)"

    **Table C.5.25** Peak responses by speed for the IPC35L2B ballasted bridge

    | Speed (km/h) | Acc. E1 | Acc. L | Acc. E2 | Defl. E1 | Defl. L | Defl. E2 | Twist |
    |---|---|---|---|---|---|---|---|
    | 0 | 0.000 | 0.000 | 0.000 | 3.241 | 2.815 | 1.205 | 0.079 |
    | 10 | 0.001 | 0.001 | 0.000 | 3.241 | 2.815 | 1.205 | 0.079 |
    | 20 | 0.003 | 0.004 | 0.002 | 3.243 | 2.818 | 1.205 | 0.079 |
    | 30 | 0.007 | 0.009 | 0.005 | 3.247 | 2.821 | 1.210 | 0.079 |
    | 40 | 0.030 | 0.034 | 0.025 | 3.274 | 2.849 | 1.236 | 0.079 |
    | 50 | 0.055 | 0.055 | 0.059 | 3.281 | 2.847 | 1.234 | 0.079 |
    | 60 | 0.046 | 0.041 | 0.050 | 3.288 | 2.860 | 1.228 | 0.079 |
    | 70 | 0.059 | 0.049 | 0.048 | 3.256 | 2.808 | 1.238 | 0.080 |
    | 80 | 0.036 | 0.039 | 0.031 | 3.270 | 2.836 | 1.219 | 0.079 |
    | 90 | 0.066 | 0.056 | 0.054 | 3.284 | 2.846 | 1.218 | 0.080 |
    | 100 | 0.063 | 0.070 | 0.066 | 3.308 | 2.861 | 1.277 | 0.080 |
    | 110 | 0.088 | 0.092 | 0.074 | 3.294 | 2.853 | 1.287 | 0.080 |
    | 120 | 0.131 | 0.140 | 0.126 | 3.256 | 2.841 | 1.269 | 0.079 |
    | 130 | 0.274 | 0.259 | 0.295 | 3.643 | 3.205 | 1.581 | 0.081 |
    | 130.2 | 0.273 | 0.263 | 0.296 | 3.641 | 3.206 | 1.579 | 0.081 |
    | 140 | 0.124 | 0.167 | 0.105 | 3.389 | 2.959 | 1.353 | 0.082 |
    | 150 | 0.150 | 0.217 | 0.155 | 3.423 | 2.997 | 1.369 | 0.082 |
    | 160 | 0.230 | 0.202 | 0.208 | 3.393 | 2.959 | 1.345 | 0.081 |
    | 170 | 0.279 | 0.262 | 0.315 | 3.331 | 2.885 | 1.518 | 0.082 |
    | 170.3 | 0.273 | 0.266 | 0.305 | 3.345 | 2.882 | 1.505 | 0.082 |
    | 180 | 0.191 | 0.241 | 0.153 | 3.414 | 2.936 | 1.358 | 0.081 |
    | 190 | 0.190 | 0.279 | 0.172 | 3.369 | 2.891 | 1.402 | 0.081 |
    | 200 | 0.266 | 0.323 | 0.212 | 3.426 | 2.978 | 1.493 | 0.083 |
    | 210 | 0.405 | 0.363 | 0.285 | 3.536 | 3.097 | 1.576 | 0.082 |
    | 220 | 0.438 | 0.435 | 0.386 | 3.632 | 3.204 | 1.646 | 0.084 |
    | 230 | 0.486 | 0.532 | 0.372 | 3.711 | 3.287 | 1.703 | 0.084 |
    | 240 | 0.614 | 0.701 | 0.523 | 3.884 | 3.424 | 1.787 | 0.083 |
    | 250 | 1.317 | 1.357 | 1.240 | 4.706 | 4.216 | 2.824 | 0.084 |
    | 260 | 2.714 | 2.678 | 2.738 | 7.420 | 6.866 | 5.482 | 0.085 |
    | 260.5 | 2.744 | 2.696 | 2.752 | 7.428 | 6.879 | 5.532 | 0.084 |
    | 270 | 1.723 | 1.963 | 1.841 | 5.346 | 4.931 | 3.604 | 0.082 |
    | 280 | 1.071 | 1.273 | 1.256 | 4.025 | 3.655 | 2.509 | 0.082 |
    | 290 | 0.739 | 1.026 | 0.924 | 3.860 | 3.404 | 1.945 | 0.082 |
    | 300 | 0.550 | 0.876 | 0.648 | 3.841 | 3.375 | 1.929 | 0.084 |
    | 310 | 0.538 | 0.787 | 0.627 | 3.815 | 3.336 | 1.808 | 0.090 |
    | 320 | 0.521 | 0.794 | 0.736 | 3.782 | 3.291 | 1.821 | 0.097 |
    | 330 | 0.915 | 0.846 | 1.298 | 3.934 | 3.278 | 2.344 | 0.122 |
    | 340 | 1.577 | 1.001 | 1.724 | 4.308 | 3.271 | 2.982 | 0.158 |
    | 340.7 | 1.559 | 1.057 | 1.697 | 4.300 | 3.258 | 2.968 | 0.158 |
    | 350 | 1.469 | 1.320 | 1.113 | 4.076 | 3.301 | 2.245 | 0.118 |
    | 360 | 1.015 | 1.151 | 0.738 | 3.868 | 3.390 | 1.772 | 0.076 |
    | 370 | 0.898 | 1.116 | 0.546 | 3.620 | 3.142 | 1.865 | 0.077 |
    | 380 | 0.818 | 1.058 | 0.468 | 3.652 | 3.156 | 1.433 | 0.078 |
    | 390 | 0.756 | 1.026 | 0.451 | 3.851 | 3.387 | 1.739 | 0.076 |
    | 400 | 0.708 | 1.034 | 0.532 | 3.770 | 3.333 | 1.831 | 0.078 |
    | 410 | 0.681 | 1.081 | 0.402 | 3.595 | 3.122 | 1.542 | 0.081 |
    | 420 | 0.684 | 1.133 | 0.413 | 3.703 | 3.228 | 1.498 | 0.081 |

??? note "`IPC35L2C` (35 m, concrete track)"

    **Table C.5.26** Peak responses by speed for the IPC35L2C concrete-track bridge

    | Speed (km/h) | Acc. E1 | Acc. L | Acc. E2 | Defl. E1 | Defl. L | Defl. E2 | Twist |
    |---|---|---|---|---|---|---|---|
    | 0 | 0.000 | 0.000 | 0.000 | 3.083 | 2.572 | 0.733 | 0.106 |
    | 10 | 0.001 | 0.001 | 0.000 | 3.083 | 2.572 | 0.734 | 0.106 |
    | 20 | 0.003 | 0.003 | 0.001 | 3.084 | 2.572 | 0.734 | 0.106 |
    | 30 | 0.006 | 0.006 | 0.003 | 3.086 | 2.573 | 0.735 | 0.106 |
    | 40 | 0.028 | 0.026 | 0.022 | 3.085 | 2.575 | 0.743 | 0.106 |
    | 50 | 0.051 | 0.046 | 0.063 | 3.126 | 2.610 | 0.786 | 0.107 |
    | 60 | 0.042 | 0.031 | 0.040 | 3.125 | 2.609 | 0.751 | 0.106 |
    | 70 | 0.089 | 0.077 | 0.069 | 3.165 | 2.641 | 0.797 | 0.106 |
    | 80 | 0.071 | 0.040 | 0.075 | 3.149 | 2.605 | 0.763 | 0.110 |
    | 90 | 0.047 | 0.037 | 0.027 | 3.097 | 2.586 | 0.740 | 0.107 |
    | 100 | 0.064 | 0.063 | 0.055 | 3.129 | 2.610 | 0.776 | 0.107 |
    | 110 | 0.067 | 0.056 | 0.051 | 3.151 | 2.618 | 0.807 | 0.107 |
    | 120 | 0.141 | 0.096 | 0.101 | 3.120 | 2.591 | 0.788 | 0.108 |
    | 130 | 0.166 | 0.133 | 0.125 | 3.097 | 2.600 | 0.764 | 0.109 |
    | 137.6 | 0.270 | 0.254 | 0.276 | 3.442 | 2.931 | 1.091 | 0.109 |
    | 140 | 0.184 | 0.172 | 0.185 | 3.291 | 2.777 | 0.937 | 0.109 |
    | 150 | 0.129 | 0.138 | 0.135 | 3.202 | 2.694 | 0.855 | 0.109 |
    | 160 | 0.272 | 0.190 | 0.252 | 3.273 | 2.717 | 0.994 | 0.116 |
    | 161.2 | 0.288 | 0.200 | 0.251 | 3.334 | 2.745 | 1.000 | 0.118 |
    | 170 | 0.210 | 0.188 | 0.186 | 3.249 | 2.700 | 0.832 | 0.110 |
    | 180 | 0.234 | 0.199 | 0.195 | 3.238 | 2.688 | 0.847 | 0.110 |
    | 190 | 0.215 | 0.172 | 0.169 | 3.258 | 2.700 | 0.853 | 0.112 |
    | 200 | 0.209 | 0.196 | 0.162 | 3.216 | 2.661 | 0.912 | 0.111 |
    | 210 | 0.279 | 0.225 | 0.221 | 3.225 | 2.672 | 0.967 | 0.112 |
    | 220 | 0.304 | 0.288 | 0.307 | 3.286 | 2.777 | 1.015 | 0.110 |
    | 230 | 0.425 | 0.376 | 0.292 | 3.392 | 2.874 | 1.053 | 0.110 |
    | 240 | 0.480 | 0.417 | 0.330 | 3.487 | 2.959 | 1.081 | 0.108 |
    | 250 | 0.516 | 0.483 | 0.431 | 3.567 | 3.027 | 1.101 | 0.107 |
    | 260 | 0.986 | 0.935 | 0.851 | 3.811 | 3.267 | 1.692 | 0.107 |
    | 270 | 2.242 | 2.117 | 2.108 | 6.075 | 5.455 | 3.680 | 0.112 |
    | 275.3 | 2.786 | 2.692 | 2.748 | 6.754 | 6.188 | 4.751 | 0.114 |
    | 280 | 2.461 | 2.400 | 2.571 | 6.090 | 5.649 | 4.437 | 0.115 |
    | 290 | 1.212 | 1.289 | 1.551 | 3.729 | 3.182 | 2.573 | 0.121 |
    | 300 | 0.718 | 0.786 | 1.237 | 3.732 | 3.277 | 2.077 | 0.132 |
    | 310 | 0.721 | 0.629 | 1.284 | 3.723 | 3.124 | 1.930 | 0.157 |
    | 320 | 1.672 | 0.947 | 1.958 | 4.127 | 3.097 | 2.813 | 0.236 |
    | 322.4 | 1.869 | 1.038 | 1.977 | 4.199 | 3.089 | 2.773 | 0.238 |
    | 330 | 1.621 | 1.113 | 1.270 | 4.275 | 3.287 | 1.992 | 0.185 |
    | 340 | 1.083 | 0.827 | 0.627 | 3.632 | 3.021 | 0.984 | 0.109 |
    | 350 | 0.841 | 0.711 | 0.426 | 3.676 | 3.052 | 1.106 | 0.110 |
    | 360 | 0.718 | 0.672 | 0.351 | 3.606 | 3.014 | 0.992 | 0.111 |
    | 370 | 0.702 | 0.685 | 0.332 | 3.494 | 2.894 | 0.853 | 0.109 |
    | 380 | 0.754 | 0.677 | 0.341 | 3.714 | 3.123 | 1.049 | 0.111 |
    | 390 | 0.693 | 0.655 | 0.460 | 3.609 | 3.022 | 0.993 | 0.116 |
    | 400 | 0.759 | 0.676 | 0.447 | 3.362 | 2.786 | 0.856 | 0.109 |
    | 410 | 0.708 | 0.680 | 0.460 | 3.740 | 3.125 | 0.980 | 0.116 |
    | 420 | 0.701 | 0.661 | 0.601 | 3.812 | 3.187 | 1.020 | 0.123 |

## References

- Korea Institute of Civil Engineering and Building Technology (2012), Dynamic Safety Analysis of IPC Girder Railway Bridges, KICT 2012-013 (in Korean).
- Korea Rail Network Authority (2004), Railway Design Standard (Railway Bridges) (in Korean).
- Korea Rail Network Authority (2005), High-Speed Railway Design Standard (Roadbed) (in Korean).
- Korea Rail Network Authority (2007), Honam High-Speed Railway Design Guideline (in Korean).
- Korea Rail Network Authority (2011), Railway Design Standard (Roadbed) (in Korean).
- Korea Rail Network Authority (2002), Specification for Performance Tests of Rail Fastening Systems (in Korean).
- UIC (2009), UIC Code 776-2, Design Requirements for Rail-Bridges Based on Interaction Phenomena between Train, Track and Bridge, 2nd edition.
- CEN, EUROCODE 1 (ENV 1991-2 Part 2), Traffic Loads on Bridges.
- Yang, Y.B., Yau, J.D., Wu, Y.S. (2004), Vehicle-Bridge Interaction Dynamics with Application to High-Speed Railways, World Scientific.
- Seo, S.B. (2006), Track Engineering, revised edition, Eolgwaal (in Korean).
