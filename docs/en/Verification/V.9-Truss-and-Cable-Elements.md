# V.9 Truss and Cable Elements

The input files are in `Examples/V.9 Truss and Cable Elements/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.9.1 Plane Truss 

For the planar truss shown in the figure, analyses were performed for the cases of a concentrated load, self-weight, and frequency analysis.

![](../../Verification/media/V.9.1.png)
**Figure V.9.1** Plane Truss Model

For the concentrated load and self-weight cases, the analysis results are shown in the figure together with the displacements and member forces obtained by hand calculation. For the natural frequencies, no reference values are used; the results with consistent mass and lumped mass are compared.

**Table V.9.1** Analysis Results

| MODE | Natural frequencies (Hz) |         | Remark |
|:----:|:------------------------:|:-------:|:------:|
|      |        CONSISTENT        | LUMPED  |        |
|  1   |         1.29239          | 1.25464 |        |
|  2   |         1.91065          | 1.86042 |        |
|  3   |         3.42578          | 2.99587 |        |
|  4   |         4.60731          | 3.66674 |        |
|  5   |         5.26115          | 4.15113 |        |
|  6   |         6.97473          | 5.94759 |        |
|  7   |         8.60843          | 6.60777 |        |
|  8   |         10.1331          | 7.38025 |        |
|  9   |         10.5681          | 8.01503 |        |
|  10  |          10.847          | 8.25481 |        |

**Input File**

- ptruss.inp : Concentric load case, Self-weight case, Frequency analysis using consistent mass

- ptrussLump.inp : Frequency analysis using lumped mass

## V.9.2 User Defined Coordinate in Support, and Displacement, Concentric Load

For the same truss structure as in the [previous section](#v91-plane-truss), the application of the UCS was verified for support constraints, displacement loads, and concentric loads. As shown in the figure, two models were prepared: Model 1 for verifying support constraints and concentric loads, and Model 2 for verifying displacement loads.  

In Model 1, to verify the concentric load application, forces in the X and Y directions were separately defined at node 4 and then compared with the case where the same load vector was applied after rotation. The load vector is identical in both cases.  

To simulate the effect of applying a displacement load or rotated support condition to a rotated location, case 1 in each model generated a separate node 100 and connected it to node 5, after which MPC constraints were applied. In each model, case 1 and case 2 must produce identical results.

The `*Print` requests in `ptrussOrient1.inp` and `ptrussOrient2.inp` write both the default GCS results and the `Inc30` orientation results. The reference result files are stored under `Result/`. `D@ALL` can therefore be compared with `D:Inc30@ALL`, and `FN@ALL` with `FN:Inc30@ALL`, to verify that nodal vector results are transformed into the requested result coordinate system.

`solidResultOrient.inp` is a single-C3D8 analytic example for checking result coordinate-system transforms numerically. It prescribes a linear displacement field so that the GCS displacement and stress values are known by hand, then checks that the `rot45` orientation output matches $R^T v$ for vectors and $R^T T R$ for tensors. The reference `*Print` and `*History` results are stored under `Result/`, and the expected values are listed in comments at the top of the input file.


![](../../Verification/media/V.9.2.png)
**Figure V.9.2** Analysis Models for the Verification of User Defined Coordinate

**Input File**

- ptrussOrient1.inp : Model 1 – Verification of Support, Concentric load, result orientation output

- ptrussOrient2.inp : Model 2 – Verification of Displacement load, result orientation output

- solidResultOrient.inp : Analytic validation of vector/tensor result orientation output

## V.9.3 Cable Element 

As shown in Figure V.9.3, an analysis was performed on a simple structure composed of a cable and a beam to verify the elastic catenary element. The cable was modeled with a single elastic catenary element, and the beam was modeled with a single linear beam element. The vertical displacement at the free end A was calculated while varying the unstressed length $L_{0}$ of the elastic catenary element, and the results were compared with those from the in-house program for cable-stayed bridge analysis developed by Prof. Hae-Sung Lee’s research team at Seoul National University (Lee et al., 2004), confirming exact agreement.

The horizontal span and the cable anchorage height are both 100 m. All translational and rotational degrees of freedom at node 1, the left end of the beam, are fixed. The translations at node 3, the upper cable anchorage, are fixed. The translations of the cable–beam junction at node 2 (A) and the beam-end rotations are free; the cable transfers no moment. The beam is a linear Euler–Bernoulli element (B3D2H) including axial deformation, while geometric nonlinearity is included for the cable.

The self-weights per unit length of the beam and cable are **30 kN/m** and **1 kN/m**, respectively, acting downward. The cable self-weight is defined per unit unstressed length. Both materials have density $\rho=10^{5}\,\mathrm{kg/m^{3}}$, and gravity is $(0,0,-1)\,\mathrm{m/s^{2}}$ in the global coordinate system, giving $w=\rho A|g|$ of 30 kN/m and 1 kN/m, respectively. Vertical displacement is **positive upward**, along global $+Z$, and is reported as `D.Z@2`.

![](../../Verification/media/V.9.3.png)
**Figure V.9.3** Verification of Cable Element

The computed vertical displacements for all four lengths agree with the original reference values to five decimal places. Each case is analyzed independently in a separate input file; the reference results are stored in the CSV with the same base name under `Result/`.

**Table V.9.2** Vertical Displacement at A

| $L_0$ (m) | Original reference (m) | Hyfeast (m) | Input file |
|---:|---:|---:|---|
| 141.0 | +0.41897 | +0.41897 | cable.inp |
| 141.2 | +0.16185 | +0.16185 | cable-L1412.inp |
| 141.5 | -0.21918 | -0.21918 | cable-L1415.inp |
| 141.7 | -0.46803 | -0.46803 | cable-L1417.inp |

**Input File**

- cable.inp : $L_0=141.0\,\mathrm{m}$
- cable-L1412.inp : $L_0=141.2\,\mathrm{m}$
- cable-L1415.inp : $L_0=141.5\,\mathrm{m}$
- cable-L1417.inp : $L_0=141.7\,\mathrm{m}$

## V.9.4 Cable temperature and vibration

The spans, material properties and load histories in these three examples were selected for HYFEAST verification. The analytical values in the tables are evaluated from the cited equations using the inputs for each example.

### V.9.4.1 Heating, cooling and free vibration under self-weight

In `cable-sag-vibration.inp`, two cables with unstressed length $b=51$ m span level supports. The half-span is $a=50$ m, the axial stiffness is $EA=20$ MN, and the weight per reference length is $w=100$ N/m. Symmetry gives zero vertical tension at midspan. Solve the first equation for horizontal tension $H$ and use the second for downward sag $d$, with $\lambda_T=1+\alpha\Delta T$ and $\alpha=1.2\times10^{-5}$ K$^{-1}$.

Salehi Ahmad Abad et al. (2013, Eqs. (3)–(5)) express thermal strain and cable geometry in the unstressed length coordinate. Here $s$ runs from midspan to a support, so the horizontal and vertical tension components are $H$ and $ws$. Integrating the two projected lengths from $s=0$ to $b$ gives the half-span and sag below.

$$
a=\frac{Hb}{EA}+\lambda_T\frac{H}{w}\operatorname{asinh}\frac{wb}{H},
\qquad
d=\frac{wb^2}{2EA}+\lambda_T\frac{\sqrt{H^2+(wb)^2}-H}{w}.
$$

**Table V.9.3** Cable horizontal tension and midspan sag by temperature change

| Temperature change | Horizontal tension $H$ (kN) | Midspan sag $d$ (m) | Vertical reaction per support (kN) |
|---|---:|---:|---:|
| 0 K | 14.2076 | 8.88276 | 5.100 |
| +40 K | 14.0400 | 8.98671 | 5.100 |
| Cooled to 0 K change | 14.2076 | 8.88276 | 5.100 |

The calculated tension, sag and reaction during heating and cooling agree with the tabulated values to output precision. Only the structural area contributes to weight. Inertia also includes the nonstructural area, giving a mass per unstressed length of $\rho_\ell=12$ kg/m. In the lumped mass matrix of Kim et al. (1998, p. 183, Eq. (18)), each element assigns $\rho_\ell b/2$ to each end. The two elements meeting at midspan therefore give $m=612$ kg in each translational direction.

For a small out-of-plane midspan displacement $y$ from the heated equilibrium, the horizontal tension in each half-span contributes a restoring force of magnitude $Hy/a$ to first order. Thus the two-element model has tangent stiffness $k_y=2H/a$ and frequency $f_1=\sqrt{k_y/m}/(2\pi)=0.15246073$ Hz. HYFEAST gives 0.152461 Hz. For an initial transverse velocity $v_0=0.001$ m/s, the undamped small-amplitude solution is $y(t)=v_0\sin(\omega t)/\omega$, with $\omega=2\pi f_1$.

Thai and Kim (2011, Eqs. (23)–(26)) use Rayleigh damping and the average-acceleration Newmark method in the incremental cable equations of motion. With the same parameters $\gamma=1/2$, $\beta=1/4$ and a time step of $\Delta t=0.01$ s, the undamped calculation differs from the analytical displacement by at most $5.05\times10^{-8}$ m at the 0.1 s output intervals over 8 s. The damped step uses their Eq. (24), $C=a_M M+a_K K$, with $a_M=0.08$ s$^{-1}$ and $a_K=0.02$ s. The modal decay rate is $(a_M+a_K\omega^2)/2$.

The in-plane vertical mode at the same equilibrium is 0.297886 Hz. Following Kim et al. (1998, Eqs. (14)–(16)), differentiate the projected lengths with respect to the end forces, here at the heated equilibrium. With half-cable flexibility components $F_{HH},F_{HV},F_{VV}$, holding the horizontal half-span fixed gives a midspan vertical stiffness of $k_z=2/(F_{VV}-F_{HV}^2/F_{HH})$. The frequency from this stiffness and the midspan mass also agrees with the eigensolution.

### V.9.4.2 Transverse modes of a taut cable

In `cable-string-modes.inp`, an 80 m span has eight equal elements of unstressed length 9.99 m each. The weight per reference length is $w=100$ N/m. All nodes are restrained along the span and vertically, so each element is a catenary over a level 10 m span and all elements carry the same horizontal tension $H$. The half-span equation of the previous example with $a=5$ m, $b=4.995$ m and $EA=99.9$ MN gives $H=100.412$ kN and a sag of 12.4 mm at the middle of each element. Both supports restrain transverse motion, and the interior nodes are free to move transversely. The out-of-plane tangent stiffness of each element is $H$ divided by its horizontal span, so the transverse vibration is that of a string with tension $H$. The current line density is $\mu=9.99$ kg/m and wave speed is $c=\sqrt{H/\mu}$.

Georgi (1993, Eqs. (5.33), (5.34), (5.39) and §6.1) gives the fixed-end mode shapes and the dispersion relation for equally spaced point masses. For a span $L$ divided into $N$ intervals, the node spacing is $h=L/N$, the interior nodal mass is $\mu h$, and mode $j$ has wave number $k_j=j\pi/L$. The first frequency below is for the continuous string and the second for the lumped system with $N$ intervals.

$$
f_j^{\mathrm{cont}}=\frac{jc}{2L},\qquad
f_j^{(N)}=\frac{Nc}{\pi L}\sin\frac{j\pi}{2N}.
$$

**Table V.9.4** Modal frequencies of the taut cable

| Mode | Continuous cable (Hz) | Eight-element analytical (Hz) | HYFEAST (Hz) |
|---:|---:|---:|---:|
| 1 | 0.626600 | 0.622581 | 0.622581 |
| 2 | 1.253199 | 1.221237 | 1.221240 |
| 3 | 1.879799 | 1.772961 | 1.772960 |

The nodal mode shapes also agree with $\sin(ij\pi/N)$ at nodes $i=0,\dots,N$. The frequency error relative to the continuum is about 0.64% in mode 1 and 5.68% in mode 3.

A separate heating step holds the support spacing fixed. The same half-span equation with $\lambda_T=1+\alpha\Delta T$ gives the horizontal tension of the heated cable. With $\alpha=10^{-5}$ K$^{-1}$ and $\Delta T=40$ K, the horizontal tension falls from 100.412 kN to 61.151 kN.

### V.9.4.3 Three-axis rigid acceleration and base excitation

In `cable-rigid-acceleration.inp`, both ends of a cable of unstressed length 8 m are free. The ends are at the same height and 10 m apart. The inputs are $EA=4000$ N, $\alpha\Delta T=0.01$ and a weight per reference length of $w=10$ N/m. The half-span equation above with $a=5$ m and $b=4$ m gives a horizontal tension of $H=961.165$ N, and each end carries half of the 80 N weight. End forces balance these forces. Additional equal nodal forces ramp over 0.2 s. At the final acceleration $(1,2,3)$ m/s², the 8 kg at each end gives an inertia force of $(8,16,24)$ N per node.

The lumped mass matrix of Kim et al. (1998, Eq. (18)) gives a translational mass $m=\rho_\ell L_0/2=2\times8/2=8$ kg at each end. Applying the uniform-ground-acceleration relation of Scott (2024) in three directions gives the following equivalent nodal load. The matrix $\mathbf R$ maps the three ground translations to the corresponding degrees of freedom at both ends.

$$
\mathbf p_{\rm eff}(t)=-\mathbf M\mathbf R\,\mathbf a_g(t).
$$

Setting $\mathbf a_g(t)=-\mathbf a(t)$ therefore produces $m\mathbf a(t)$ at each node. The comparison uses displacements from the nodal-load analysis and **relative displacements** from the base-excitation analysis.

**References for V.9.4**

- Salehi Ahmad Abad, M., Shooshtari, A., Esmaeili, V., and Naghavi Riabi, A. (2013). Nonlinear analysis of cable structures under general loadings. *Finite Elements in Analysis and Design*, 73, 11–19. [DOI](https://doi.org/10.1016/j.finel.2013.05.002)
- Kim, M. Y., Kim, N. I., and Ahn, S. S. (1998). Static Non-linear Finite Element Analysis of Spatial Cable Networks. *Journal of the Computational Structural Engineering Institute of Korea*, 11(1), 179–190 (in Korean). [Journal record](https://db.koreascholar.com/Article/Detail/323508)
- Thai, H.-T., and Kim, S.-E. (2011). Nonlinear static and dynamic analysis of cable structures. *Finite Elements in Analysis and Design*, 47(3), 237–246. [DOI](https://doi.org/10.1016/j.finel.2010.10.005)
- Georgi, H. (1993). *The Physics of Waves*. Prentice Hall. [Harvard University, PDF](https://bpb-us-e1.wpmucdn.com/sites.harvard.edu/dist/f/94/files/2022/04/onenew.pdf)
- Scott, M. H. (2024). Effective Earthquake Forces. *OpenSees Digital*, 2024-06-02. [OpenSees Digital](https://openseesdigital.com/2024/06/02/effective-earthquake-forces/)

