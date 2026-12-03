# V.16 ModelUpdating and ShapeEstimation Steps

The input files are in `Examples/V.16 ModelUpdating and ShapeEstimation Step/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.16.1 Model Updating Step

A static and modal model updating verification was performed for a simply supported slab measuring $20\ \mathrm{m} \times 10\ \mathrm{m}$ with a thickness of $1.0\ \mathrm{m}$, modeled using shell elements (S4F). As shown in the figure, material properties were assigned to four regions, and eigenvalue analysis along with self-weight analysis was conducted to generate artificial measurement data. The verification examined whether, when a single material property was applied in the analysis, the material properties of the four regions used to generate the artificial measurements could be accurately estimated. A total of nine strain sensors were applied. The elastic moduli of the four regions used to generate the artificial measurements are $2.3\times10^{10}$, $2.0\times10^{10}$, $2.7\times10^{10}$, and $2.8\times10^{10}$ Pa. Relative to the initial value of $2.5\times10^{10}$ Pa, the true values of the design variable `stiff` are 0.92, 0.80, 1.08, and 1.12, and the true value of `mass` is 1.


![](../../Verification/media/V.16.1.png)
**Figure V.16.1** Application of Material Models (by Color) and Sensor Placement Status

**Design Variable Settings and Initial Values**

```
*DesignVariable
stiff, slab1
stiff, slab2
stiff, slab3
stiff, slab4

*Material, TYPE=IsoElasticity, Name=conc
2.5e+10, 0.2, 0, 2500 
```


**Static Model Updating Results [Number of Iterations = 4]**


```
################################################
# * Automatic generated file from ModelUpdating
# * Design variables
# stiff, slab1, 0.919989
# stiff, slab2, 0.800017
# stiff, slab3, 1.08001
# stiff, slab4, 1.11997
################################################

*Material, TYPE=IsoElasticity, Name=conc-1
2.29997e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-2
2.00004e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-3
2.70003e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-4
2.79992e+10, 0.2, 0, 2500
```

- Agrees with the true values within 0.01%.

 
**Modal Model Updating Results (Stiffness-Only Fitting) [Number of Iterations = 12]**

```
################################################
# * Automatic generated file from ModelUpdating
# * Design variables
# stiff, slab1, 0.915975
# stiff, slab2, 0.795228
# stiff, slab3, 1.09126
# stiff, slab4, 1.12278
################################################

*Material, TYPE=IsoElasticity, Name=conc-1
2.28994e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-2
1.98807e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-3
2.72815e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-4
2.80696e+10, 0.2, 0, 2500 
```

- Agrees with the true values within about 1%.

**Modal Model Updating Results (Simultaneous Stiffness and Mass Fitting) [Number of Iterations = 69]**

```
################################################
# * Automatic generated file from ModelUpdating
# * Design variables
# stiff, slab1, 0.946149
# stiff, slab2, 0.822749
# stiff, slab3, 1.11071
# stiff, slab4, 1.15184
# mass, slab, 1.02843
################################################

*Material, TYPE=IsoElasticity, Name=conc-1
2.36537e+10, 0.2, 0, 2571.08 

*Material, TYPE=IsoElasticity, Name=conc-2
2.05687e+10, 0.2, 0, 2571.08 

*Material, TYPE=IsoElasticity, Name=conc-3
2.77677e+10, 0.2, 0, 2571.08 

*Material, TYPE=IsoElasticity, Name=conc-4
2.87959e+10, 0.2, 0, 2571.08 
```

- The stiffness and mass factors grow by the same ratio (about 1.028). The stiffness-to-mass ratio matches the true values, but each factor is off by about 3%.

**Bayesian Modal Model Updating Results (Stiffness-Only Fitting) [Number of Iterations = 300]**

```
################################################
# * Automatic generated file from ModelUpdating
# * Design variables
# stiff, slab1, 0.917861
# stiff, slab2, 0.804127
# stiff, slab3, 1.08549
# stiff, slab4, 1.10184
################################################

*Material, TYPE=IsoElasticity, Name=conc-1
2.29465e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-2
2.01032e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-3
2.71373e+10, 0.2, 0, 2500 

*Material, TYPE=IsoElasticity, Name=conc-4
2.75461e+10, 0.2, 0, 2500 
```

- Agrees with the true values within about 1.6%.
- The maximum iteration number and tolerance should be calibrated for the problem.
- Computationally expensive, but robust.

**Bayesian Modal Model Updating Results (Simultaneous Stiffness and Mass Fitting) [Number of Iterations = 300]**

```
################################################
# * Automatic generated file from ModelUpdating
# * Design variables
# stiff, slab1, 1.00128
# stiff, slab2, 0.870686
# stiff, slab3, 1.17542
# stiff, slab4, 1.21895
# mass, slab, 1.08835
################################################

*Material, TYPE=IsoElasticity, Name=conc-1
2.50319e+10, 0.2, 0, 2720.88 

*Material, TYPE=IsoElasticity, Name=conc-2
2.17672e+10, 0.2, 0, 2720.88 

*Material, TYPE=IsoElasticity, Name=conc-3
2.93856e+10, 0.2, 0, 2720.88 

*Material, TYPE=IsoElasticity, Name=conc-4
3.04737e+10, 0.2, 0, 2720.88 
```

- The stiffness and mass factors grow by the same ratio (about 1.088), and the stiffness-to-mass ratio matches the true values.
- The maximum iteration number and tolerance should be calibrated for the problem.
- Computationally expensive, but robust.

**Input File**

- S4F.inp : Generates the artificial measurements (`S4F-SelfWeight.csv`, `S4F-Mode.csv`) from the properties of the four regions
- S4F-Update.inp : The five model updates above. Measurements are read from `S4F-SelfWeight.dat` and `S4F-Mode.dat`, and the estimates are saved in `*-Result*.inp` named after each step. Reference files are in `result/`.



## V.16.2 ShapeEstimation Step

Shape estimation was performed for the slab used in [Section V.16.1](#v161-model-updating-step) (a simply supported slab measuring 20 m\*10 m with a thickness of 1.0 m).

**Input data**: `updown.dat`

```
# sensorPoint1, sensorPoint2, ...
0.00023509,0.00032888,0.00021655,0.00023181,0.00033321,0.00020855,0.00024429,0.00035479,0.00021098
0.00023509,0,-0.00021655,0.00023181,0,-0.00020855,0.00024429,0.,-0.00021098
```

![](../../Verification/media/V.16.2-1.png)
**Figure V.16.2(a)** Sensor locations on the slab shape estimation model

![](../../Verification/media/V.16.2.png)
**Figure V.16.2(b)** Illustrative Example of ShapeEstimation


**Input File**

- S4F-ShapeEstimation.inp
