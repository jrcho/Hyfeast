# Tutorials

The folders in `Examples/Tutorials/` follow the chapter numbers and names below. Copy the files listed in each chapter to your working folder.

{: #common-workflows }

**Common Workflows**

- **Finite element analysis in the GUI** — In [Tutorial 1. Getting Started](1-Getting-Started.html), import the provided frame model `frame.inp` into hfStudio. Run the analysis and inspect the deformed shape and results in the viewer.
- **Finite element analysis from an input file** — In [Tutorial 2. Beam Cantilever](2-Beam-Cantilever.html), read how the `.inp` file defines materials, sections, loads, and analysis steps. Run the example with hfAnalyzer and compare the tip deflection in the text output with a hand calculation. You can also open the result database in hfStudio.
- **Section modelling and analysis** — Copy `Examples/Section/RCBeam.hf2d` from the installation folder to your working folder and open it in hf2DStudio. Select **R360x480**, choose **Operation > Make Linear Mesh**, and check that **Section Property** reports an area of $172{,}800\,\mathrm{mm}^2$. Choose **Operation > Start Analysis** and inspect the moment–curvature plot in the **Analysis** tab. [Meshing and section analysis screens](../2D-Section-Tools/hf2DStudio/2.6-Operation-and-Analysis.html#make-mesh)
