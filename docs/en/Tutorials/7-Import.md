# 7 Importing External Models { #import-model }

This tutorial imports a MIDAS Gen MGT file and an Abaqus input file into hfStudio, inspects the models, and saves them as HDB files. The examples are in `Examples/Tutorials/7-Import/` under the installation folder. If you are new to the program, first follow [1 Getting Started](1-Getting-Started.html) for view controls and saving.

## 7.1 Prepare the examples { #prepare }

Copy these two files to the working folder `D:\Work\Import`. Create the working folder first.

**Table T.7.1** File types and models in the import examples

| File | Import type | Model |
|---|---|---|
| `SMF_16F_v0_Rev2-S.mgt` | `MGT` | 16-story frame |
| `LNG_TY_CC_0.16.abaqus.inp` | `Abaqus` | Cylindrical tank and internal fluid mesh |

## 7.2 Import the MGT frame { #mgt }

1. In hfStudio, choose **File > New** to start with an empty model. Save any model you were working on first.
2. Choose **File > Import from File**.
3. Select **MGT** as the file type and choose `D:\Work\Import\SMF_16F_v0_Rev2-S.mgt`.
4. Use **Display > View > IsoZ** and **Fit** to see the whole frame. Check the materials, sections, support, and Step in the Model Tree.
5. Use **File > Save As** to save `D:\Work\Import\mgt-building.hdb`.

![](../../Tutorials/media/T.7.1.png)
**Figure T.7.1** Imported MGT Frame Model

**Table T.7.2** Model properties after importing the MGT frame

| Item | Imported value |
|---|---|
| Nodes | 1,313 |
| Elements | 2,768 |
| Materials | `SC`, `SG`, `SB` |
| Sections | 44 |
| Beam coordinate systems | `BeamCS-90` (256 beams with MGT `ANGLE` 90) |
| Support | `DefaultSupport` |
| Step | `DefaultFreqStep` |

The imported model has no loads. Before analysis, review the unit system, material and section values, supports, loads, and Step settings, and define the required items. This tutorial ends after inspecting and saving the imported model.

## 7.3 Import the Abaqus mesh { #abaqus }

1. Save the MGT model, then choose **File > New** to prepare an empty model. Import adds data to the current model, so start each example with a new model.
2. Choose **File > Import from File**.
3. Explicitly select **Abaqus** as the file type, then choose `D:\Work\Import\LNG_TY_CC_0.16.abaqus.inp`. The `.inp` extension is also used for Hyfeast inputs, so the format must be specified.
4. Use **Display > View > IsoZ** and **Fit** to see the whole tank, and inspect the node and element sets in the Model Tree.
5. Use **File > Save As** to save `D:\Work\Import\abaqus-tank.hdb`.

![](../../Tutorials/media/T.7.2.png)
**Figure T.7.2** Imported Abaqus Tank Mesh

**Table T.7.3** Model properties after importing the Abaqus tank mesh

| Item | Imported value |
|---|---|
| Nodes | 109,387 |
| Elements | 217,620 |
| Example element sets | `FLUID`, `TANK`, `TANKROOF`, `INTERFACE` |
| Example node sets | `TANKBASE`, `TOPRING`, `TANKOUT` |
| Materials, sections, loads, Steps | None |

This file imports nodes, elements, and sets. Add the materials, sections, loads, boundary conditions, and Steps required for the imported model before analysis. Check the **Output Window** messages together with the Model Tree to see how the original material and analysis definitions were handled.

## 7.4 Check the saved models { #check }

Reopen each saved HDB with **File > Open**. For the MGT model, inspect the frame and its material, section, support, and Step lists. For the Abaqus model, inspect the mesh and sets. Both models open in preprocessing mode because no analysis results have been produced yet.

Check that each import started with an empty model and that the Abaqus format was explicitly selected. Compare the node and element counts and sets with the tables above, then reopen the saved HDB to verify that the same contents are preserved.

## 7.5 Import through Remote Control { #remote }

You can perform the same work through [Remote Control](../Remote-Control/1-Basics.html). Prepare an empty model in hfStudio, then run the commands below. Adjust the working folder to your own path.

```powershell
hfStudio --remote import "D:\Work\Import\SMF_16F_v0_Rev2-S.mgt" --type MGT
hfStudio --remote model-info
hfStudio --remote save "D:\Work\Import\mgt-building.hdb"
```

To try Abaqus, save the previous model and use **File > New** to prepare another empty model, then run:

```powershell
hfStudio --remote import "D:\Work\Import\LNG_TY_CC_0.16.abaqus.inp" --type Abaqus
hfStudio --remote model-info
hfStudio --remote save "D:\Work\Import\abaqus-tank.hdb"
```

Check `nodeCount`, `elementCount`, and the name lists in `model-info` against the tables above. If several hfStudio instances are running, add `--target <id>` after `--remote` in each command to select the same instance. If the import response has `partialFailure=true`, inspect the rejected items in the **Output Window**. See [Import from File](../hfStudio/2.2-File.html#import-from-file-import-from-clipboard) for format rules and [import](../Remote-Control/hfStudio/2.4-File.html#import) for command syntax.
