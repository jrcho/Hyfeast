# V.2 Material Nonlinear Beam Element

The input files are in `Examples/V.2 Material Nonlinear Beam Element/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.2.1 Uniaxial Concrete Material Model 

To verify the uniaxial concrete model, a hysteresis behavior test was performed for a compressive strength of 27 MPa, a tensile strength of 3 MPa, and an elastic modulus of 25,000 MPa. This example is not compared with separate numerical reference values; it checks that the results follow the envelope and unloading/reloading rules defined by each material model.

![](../../Verification/media/V.2.1.png)
**Figure V.2.1** Compressive Envelope (UGenericTest1.inp)

![](../../Verification/media/V.2.2.png)
**Figure V.2.2** Loading and Reloading of Mander model and Maekawa model (UGenericTest1.inp)

![](../../Verification/media/V.2.3.png)
**Figure V.2.3** Loading and Reloading of Mander model and Maekawa model (UGenericTest2.inp)

![](../../Verification/media/V.2.4.png)
**Figure V.2.4** Loading and Reloading of Mander model and no tensile strength model (UGenericTest3.inp)

![](../../Verification/media/V.2.5.png)
**Figure V.2.5** Loading and Reloading of Mander model and tensile cut-off model (UGenericTest4.inp)

Rebar models were examined using the UGeneric, USteel, and vonMises materials. As shown in Figure V.2.6, a perfectly elastic-plastic rebar can be reproduced with UGeneric, but using UGeneric for a hardening rebar is unrealistic because UGeneric can only reproduce isotropic hardening.

![](../../Verification/media/V.2.6.png)
**Figure V.2.6** Perfectly-Plastic Steel and Hardening Steel using UGeneric (USteelTest.inp)

Figure V.2.7 shows the hysteresis curves of USteel with the Menegotto-Pinto model and of the von Mises model with kinematic hardening.

![](../../Verification/media/V.2.7.png)
**Figure V.2.7** USteel and vonMises material

**Input File**

- UGenericTest1.inp: Compression side – Mander, Hognestad, and CEB models; Tension side – Maekawa model + plastic behavior; Loading in compression direction, including loading and reloading tests.

- UGenericTest2.inp: Compression side – Mander, Hognestad, and CEB models; Tension side – Maekawa model + damage elastic behavior; Loading and reloading tests.

- UGenericTest3.inp: Compression side – Mander, Hognestad, and CEB models; Tension side – no strength, damage elastic behavior; Loading and reloading tests.

- UGenericTest4.inp: Compression side – Mander, Hognestad, and CEB models; Tension side – cut-off type damage elastic behavior; Loading and reloading tests.

- USteelTest.inp: Steel rebar test with UGeneric, Usteel, vonMises



## V.2.2 Cyclic Loaded Bar with Material Softening

An analysis is performed for the case where two bars with different cross-sections and material properties are connected, as shown in the figure. The left bar uses a material model with material softening, while the right bar is modeled as elastic. This problem is intended to verify the validity of the theoretical approach for determining the internal forces of fiber elements (element state determination).


![](../../Verification/media/V.2.8.png)
**Figure V.2.8** Steel Bar with Material Softening

![](../../Verification/media/V.2.9.png)
**Figure V.2.9** Analysis Result ; (a) Loading History, (b) Response at the End Node

**Input File**

- softbar.inp

## V.2.3 Nonlinear Analysis of Steel Cantilever (Elasto-perfect plastic material)

An analysis was performed on a steel cantilever beam with elastic–plastic material properties. First, the case with an elasto–perfectly plastic material was analyzed and compared with the analytical solution. For a steel cantilever beam with a rectangular cross-section, an analysis was conducted under bending loads using an elastic–plastic bilinear material model (Figure V.2.10). This example illustrates the difference between the force-based formulation and the displacement-based formulation. In the case of the force-based formulation, accurate results close to the analytical solution can be obtained with just one element, whereas for the displacement-based element, approximately 20 elements are required to achieve accurate results.


![](../../Verification/media/V.2.10.png)
**Figure V.2.10** Analysis Model

The cross-section was discretized into 40 fibers.


![](../../Verification/media/V.2.11.png)
**Figure V.2.11** Analysis Results According to Element Type and Number

**Input File**

- cant-B2D2H-1.inp: B2D2H, 1 element

- cant-B2D2H-10.inp: B2D2H, 10 elements

- cant-B3D2H-1.inp: B3D2H, 1 element

- cant-B3D2H-10.inp: B3D2H, 10 elements

- cant-B2D2H-1-rebar.inp: B2D2H, 1 element + Tendon elements (end layers replaced with Tendon elements)

- cant-B2D2H-10-rebar.inp: B2D2H, 10 elements + Tendon elements (end layers replaced with Tendon elements)

- cant-B3D2H-1-rebar.inp: B3D2H, 1 element + Tendon elements (end layers replaced with Tendon elements)

- cant-B3D2H-10-rebar.inp: B3D2H, 10 elements + Tendon elements (end layers replaced with Tendon elements)

- cant-B3D2H-10-ec.inp: B3D2H, 10 elements + Truss elements + Embedded Constraint applied (end layers modeled with Truss elements and connected via embedded constraint)

## V.2.4 Nonlinear Analysis of Steel Cantilever (Elasto-plastic material)

An analysis is performed for the model in [Section V.2.3](#v23-nonlinear-analysis-of-steel-cantilever-elasto-perfect-plastic-material) using a material model with slight hardening.

![](../../Verification/media/V.2.12.png)
**Figure V.2.12** Analysis of a Cantilever with a Hardening Material

**Input File**

- cant-B2D2H-10-h.inp : B2D2H, 10 elements

- cant-B3D2H-10-h.inp : B3D2H, 10 elements

**References**

1.  F. Taucer, E. Spacone and F. C. Filippou, "A fiber beam-column element for seismic response analysis of reinforced concrete structures", p.86

2.  Wane-Jang Lin, "Modern computational environments for seismic analysis of highway bridge structures", p.89

3.  J. M. Gere and S. P. Timoshenko, "Mechanics of Materials", 3rd edition, p.519.
