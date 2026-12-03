# V.12 Rebar and Tendon Modeling

The input files are in `Examples/V.12 Rebar and Tendon Modeling/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.12.1 Prestress

A tendon modeled with EmbeddedLine elements is prestressed with `*State, TYPE=Pretension` and `*State, TYPE=Posttension`, and the results are compared with hand calculations.

A tendon ($E_p=200$ GPa, $A_p=0.01$ m²) is placed at the centroid of a concrete bar of length $L=4$ m ($E_c=40$ GPa, $A_c=1$ m²), and a prestress of $\sigma_p=200$ MPa is applied to the tendon. The left end (node 1) is fixed and the right end (node 2) is free in the axial direction. The concrete is modeled with B2D2H, CPS4, and C3D8 elements, using one or four elements each.

![](../../Verification/media/V.12.1.png)
**Figure V.12.1** Simple Verification Model for Prestress

In pretension, the tendon force is released while the tendon is bonded to the concrete, so the strain is governed by the transformed section stiffness.

$$
\varepsilon_c=-\frac{\sigma_pA_p}{E_cA_c+E_pA_p},\qquad
\sigma_{p,e}=\sigma_p+E_p\varepsilon_c
$$

In posttension, the tendon force is applied directly to the concrete at the anchorages, so the tendon stress remains $\sigma_p$.

$$
\varepsilon_c=-\frac{\sigma_pA_p}{E_cA_c},\qquad
\sigma_{p,e}=\sigma_p
$$

The end displacement is $u_2=\varepsilon_cL$ and the concrete stress is $\sigma_c=E_c\varepsilon_c$. For all element types and element counts, the analysis results agree with the hand calculations within output precision.

**Table V.12.1** Analysis Results

| Item | Pretension<br>Hand calc. | Pretension<br>Analysis | Posttension<br>Hand calc. | Posttension<br>Analysis |
|:---|---:|---:|---:|---:|
| Displacement at node 2, $u_2$ (m) | $-1.9048\times10^{-4}$ | -0.00019048 | $-2.0\times10^{-4}$ | -0.0002 |
| Concrete stress $\sigma_c$ (Pa) | $-1.9048\times10^{6}$ | -1.9048e+06 | $-2.0\times10^{6}$ | -2e+06 |
| Tendon stress $\sigma_{p,e}$ (Pa) | $1.9048\times10^{8}$ | 1.9048e+08 | $2.0\times10^{8}$ | 2e+08 |

The results above use the default integration of the EmbeddedLine section (`Aligned`). The `Unaligned` option divides the tendon into nsegment parts independently of the host elements and applies the trapezoidal rule, so element stresses converge to the exact solution only when the segments are sufficiently refined. Table V.12.2 shows the results of the four-element B2D2H model for varying nsegment. The end displacement is close to the exact value even with coarse segments, while the scatter of the concrete stress decreases in inverse proportion to nsegment. If nsegment is not specified, the tendon is divided into three times the number of elements it passes through (12 in this model).

**Table V.12.2** Unaligned Integration Results (B2D2H, 4 elements)

| nsegment | Pretension $u_2$ (m) | Pretension tendon stress (MPa) | Posttension concrete stress (MPa) |
|---:|---:|---:|---:|
| 4 | $-1.8940\times10^{-4}$ | 186.1 ~ 195.1 | $-3.00$ ~ $-1.00$ |
| 8 | $-1.9021\times10^{-4}$ | 188.2 ~ 192.8 | $-2.50$ ~ $-1.50$ |
| 12 | $-1.9036\times10^{-4}$ | 189.0 ~ 192.0 | $-2.33$ ~ $-1.67$ |
| 16 | $-1.9041\times10^{-4}$ | 189.4 ~ 191.6 | $-2.25$ ~ $-1.75$ |
| 40 | $-1.9047\times10^{-4}$ | 190.0 ~ 190.9 | $-2.10$ ~ $-1.90$ |
| 400 | $-1.9048\times10^{-4}$ | 190.4 ~ 190.5 | $-2.01$ ~ $-1.99$ |
| Hand calc. | $-1.9048\times10^{-4}$ | 190.48 | $-2.00$ |

**Input File**

- `bar-B2D2H-1.inp`, `bar-B2D2H-4.inp`: B2D2H concrete, one / four elements
- `bar-CPS4-1.inp`, `bar-CPS4-4.inp`: CPS4 concrete, one / four elements
- `bar-C3D8-1.inp`, `bar-C3D8-4.inp`: C3D8 concrete, one / four elements
- `bar-B2D2H-4-UNseg.inp`: four B2D2H concrete elements, `Unaligned` integration. nsegment is set as in `-p "<N>=40"`.

Each input consists of two steps, `pretension` and `posttension`. Running `bar-*-1.inp` and `bar-*-4.inp` with `-p "UN"` uses `Unaligned` integration. Reference results are stored in `*-AL.csv` and `bar-B2D2H-4-UNseg-N*.csv` under `RESULT/`.
