# V.11 Advanced Constraints

The input files are in `Examples/V.11 Advanced Constraints/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

To verify the spring constraint, as shown in the figure, a spring was connected to the free end of a cantilever both as an element and as a constraint, and the solutions were compared.

![](../../Verification/media/V.11.1.png)
**Figure V.11.1** Analysis Model

**Table V.11.1** Static Analysis Results: Tip Displacement

| Without spring | With spring<br>By Spring Element | With spring<br>By Spring Constraint | With spring<br>By EarthSpring Constraint |
|----------------|----------------------------------|-------------------------------------|------------------------------------------|
| 198.33         | 39.9117                          | 39.9117                             | 39.9117                                  |



**Table V.11.2** Comparisons of natural frequencies

| Without spring                                                                                                | With spring<br>By Spring Element                                                                           | With spring<br>By Spring Cosntraint                                                                        | With spring<br>By EarthSpring Constraint                                                                   |
|:-------------------------------------------------------------------------------------------------------------:|:----------------------------------------------------------------------------------------------------------:|:----------------------------------------------------------------------------------------------------------:|:----------------------------------------------------------------------------------------------------------:|
| 0.0951002<br>0.269454<br>0.59355<br>1.57558<br>1.62146<br>1.65197<br>3.21012<br>4.17111<br>4.28854<br>4.74205 | 0.35565<br>0.56388<br>0.84119<br>1.70113<br>1.70698<br>1.74593<br>3.25484<br>4.17111<br>4.31754<br>4.78775 | 0.35565<br>0.56388<br>0.84119<br>1.70113<br>1.70698<br>1.74593<br>3.25484<br>4.17111<br>4.31754<br>4.78775 | 0.35565<br>0.56388<br>0.84119<br>1.70113<br>1.70698<br>1.74593<br>3.25484<br>4.17111<br>4.31754<br>4.78775 |

![](../../Verification/media/V.11.2.png)
**Figure V.11.2** Connect nodes using Rigid Link or Spring

![](../../Verification/media/V.11.3.png)
**Figure V.11.3** Connect nodes formed by Embedded Constraint using Rigid Link or Spring

**Table V.11.3** Static Analysis Results

| Without Segments | Three-Segments<br>RigidLink | Three-Segments<br>Spring | Three-Segments<br>Embedded+RigidLink | Three-Segments<br>Embedded+Spring |
|------------------|-----------------------------|--------------------------|--------------------------------------|-----------------------------------|
| 3.37928e-05      | 3.05851e-05                 | 3.05852e-05              | 3.05851e-05                          | 3.05852e-05                       |


**Table V.11.4** Frequency Analysis Results (Natural Frequencies in Order)

| Without Segments                         | Three-Segments<br>RigidLink              | Three-Segments<br>Spring                 | Three-Segments<br>Embedded+RigidLink     | Three-Segments<br>Embedded+Spring        |
|:----------------------------------------:|:----------------------------------------:|:----------------------------------------:|:----------------------------------------:|:----------------------------------------:|
| 40.8517<br>54.0611<br>153.508<br>156.798 | 43.6544<br>57.3514<br>160.169<br>163.263 | 43.6544<br>57.3513<br>160.169<br>163.262 | 43.6544<br>57.3484<br>160.079<br>163.263 | 43.6543<br>57.3481<br>160.078<br>163.262 |

**Input File**

- CantC3D8.inp : Cantilever end spring modeled with a Spring element, a Spring constraint, and an EarthSpring constraint (Table V.11.1, V.11.2)

- Box.inp : Three segments connected by combinations of RigidLink, Spring, and Embedded constraints (Table V.11.3, V.11.4)
