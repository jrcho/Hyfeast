# 12. *Sensor { #12-sensor }

The sensor command is specified as `*Sensor`. It must have a unique name, and names cannot be duplicated. With `*Sensor`, you can define a sensor object that enables the output of displacement, velocity, acceleration, and strain at any location within the model.

{: #121-sensor }

Specify the sensor.

```
*Sensor, Type=type, Name=name
 ...
```

##### Keyword line
!!! note ""
    - __Type=type:__ Sensor type
        * __Point:__ Defines a sensor for a set of measurement points
        * __Line:__ Defines a sensor for a set of multiple measurement points along a spline
        * __TrackTwist:__ Defines a sensor for track twist within the track
        * __SeepageFlowRate:__ Defines a sensor for the seepage flow rate through an element-face surface
    - __Name=name:__ Sensor name. `WB` and names starting with `WB.` are reserved for seepage water-balance requests and cannot be used.

The Sensor command is used to output field values such as strain, displacement, velocity, and acceleration at any position and direction within the finite element model, or for special analysis purposes. A Sensor represents a collection of measurement points and has a unique name. Sensors are generally categorized into standard sensors, which measure strain, displacement, velocity, and acceleration at specific locations, and special sensors. Standard sensors are further divided into PointSensor, where the user specifies location and direction directly, and LineSensor, where a spline is specified and points along the spline are measured. In LineSensor, the direction uses the tangent vector calculated from the spline. Special sensors currently include track twist and seepage flow-rate sensors.

▪ Output Purpose
Standard Sensors and TrackTwist Sensors are requested directly by Sensor name in the supported `*Output`, `*Print`, and `*History` commands. SeepageFlowRate Sensors are requested only in seepage `*History` using `Q@name` or `VQ@name`.

▪ Special Analysis Purpose
Sensors are used in `*Step, Type=ModelUpdating` and `*Step, Type=ShapeEstimation` to compare analysis values with measured values. Only standard sensors can be used for this purpose.

## 12.1 *Sensor, Type=Point { #1211-sensor-typepoint }
Defines a PointSensor that reports strain, displacement, velocity, and acceleration at a given point.

```
*Sensor, Type=Point, Name=name
  Strain|Displacement|Velocity|Acceleration, hostElset
  id, x, y, z, dx, dy, dz
  ...
```

##### First data line
!!! note ""
    - __Strain|Displacement|Velocity|Acceleration:__ Select sensor type. Case-sensitive.
    - __hostElset:__ Parent elset containing the measurement point

##### Second data line and subsequent data lines
!!! note ""
    - __id:__ Unique identifier for the measurement point (required). Duplicate IDs are not allowed.
    - __x, y, z, dx, dy, dz:__ Coordinates [L] and direction vector of the measurement point (required). The provided direction vector is normalized to a unit vector. For a strain sensor on a shell element whose direction has a component through the thickness, the through-thickness strain is included as follows. S3, S4, S3F and S4F compute it from the in-plane strains with the plane-stress relation and do not include the thermal expansion term. The Poisson's ratio is that of the material for a homogeneous section of an isotropic elastic material, and 0.2 for any other section. CS6 and CS8 do not include the strain that a temperature load produces directly on the internal degrees of freedom of the element (for example, a temperature gradient through the thickness of a homogeneous section).



##### Example

```
*Sensor, Type=Point, Name=sensor1
 Strain, girder
 1, 1,   0.0, 0, 1,0,0   # id, x, y, z, dx, dy, dz
 2, 5,  -2.3, 0, 1,0,0
 3, 10,  0.0, 0, 1,0,0


*Step, Type=Static, Name=case1
...
*Output
 D, sensor1
*Print, File=Case1.prn
 D@Left, sensor1
*History, Name=outHistory
 case1
 D.X@10    # Dx at node 10
 sensor1     # Values for measurement points in `sensor1`
```

## 12.2 *Sensor, Type=Line { #1212-sensor-typeline }

Defines a LineSensor that reports strain, displacement, velocity, and acceleration along a spline.


```
*Sensor, Type=Line, Name=name
 Strain|Displacement|Velocity|Acceleration, hostElset, spline, startId
 s, ..., start:end:spacing, ...
 ...
```

##### First data line
!!! note ""
    - __Strain|Displacement|Velocity|Acceleration:__ Select sensor type. Case-sensitive.
    - __hostElset:__ Parent elset containing the measurement point
    - __spline:__ Spline where the sensor measurement points are placed (required)
    - __startId:__ Starting unique identifier for measurement points (optional; default: 1)

##### Second data line and subsequent data lines
!!! note ""
	- __s, ..., `start:end:spacing`, ... :__ Sensor locations can be specified either as a single number s or as a range expression (`start:end:spacing`) [L]. A range expression generates locations in the form start, start+spacing, ... up to end. At each location, the sensor’s direction vector is taken from the direction vector computed along the spline.


##### Example

```
*Geometry, Type=Spline, Name=spline
 0,  0,  0
 10, 0.8,0
 20, 0,  0

*Sensor, Type=Line, Name=lineSensor1
 Strain, girder, spline, 1
 0:9:3, 15     # 0,3,6,9,15

*Step, Type=Static, Name=Case1
 ...
*Output
 D, lineSensor1

*Step, Type=Static, Name=Case2
 ...
*Output
 D, lineSensor1

*History, Name=history
 Case1, Case2
 D.X@10        # Dx at node 10
 lineSensor1     # Values for measurement points in `lineSensor1`
```

## 12.3 *Sensor, Type=TrackTwist { #1213-sensor-typetracktwist }

Track twist within the track

```
*Sensor, Type=TrackTwist, Name=name
  line1, line2, spacing, advance, startId
```

##### First data line
!!! note ""
    - __line1, line2:__ Elsets forming the track with beam elements (required)
    - __spacing:__ Length in the direction of progression for each rectangular block [L], typically set to 3 m (required)
    - __advance:__ Distance the rectangular block shifts [L], typically `spacing/10` (required)
    - __startId:__ Starting unique identifier for measurement points (optional; default: 1)

Track twist can be calculated for a track composed of beam elements. The two lines must be straight, parallel, and of equal length. In design standards, `spacing` represents the length subject to track twist, typically set to 3 m, but it should be specified according to the unit in use. `advance` is the distance that each rectangular block moves, producing one twist value per block. Thus, the number of sensor points is `(track length – spacing)/advance`. The sensor point IDs start from 1. For example, on a 30 m rail with `spacing = 3 m` and `advance = 0.5 m`, `(30 - 3)/0.5 = 54` sensor points will be created.

￭ Note
When calculating twist or displacement for points on the track formed by beam elements, always use the shape function of the `B3D2H` element (Bernoulli beam). Even if using `B3D2MH`, which accounts for shear deformation, the shape function of `B3D2H` is applied, based on the assumption that the rail is sufficiently slender.


##### Example

```
*Sensor, Type=TrackTwist, Name=TrackIrr
 line1, line2, 3, 0.3

*Step, Type=Dynamic, Name=DYN
 ...
*Output
 D, TrackIrr

*History, Name=TrackOutput
 DYN
TrackIrr
```

## 12.4 *Sensor, Type=SeepageFlowRate { #1214-sensor-typeseepageflowrate }

Defines the total seepage flow rate through an existing element-face `Surface`.

```
*Sensor, Type=SeepageFlowRate, Name=name
 surface, Normal|Reverse
```

##### First data line
!!! note ""
    - __surface:__ A non-empty element-face `Surface` made of active 2D, axisymmetric, or 3D seepage elements. For an internal section, include only one of the two coincident element faces.
    - __Normal|Reverse:__ `Normal` makes the stored element-face normal positive; `Reverse` makes its opposite positive.

The reported rate is

$$
Q=\int_A \mathbf q\cdot\mathbf n\,dA.
$$

The integration uses the SolidSection thickness in 2D, $2\pi r$ in axisymmetry, and the physical face area in 3D. The sensor recomputes the Darcy flux at the section integration points; it does not extrapolate the stored `FLX` field.

Request `Q@name` in a Steady or Transient seepage `*History`. In a Transient step, `VQ@name` accumulates the accepted end-of-increment rates as $VQ\mathrel{+}=Q_{n+1}\Delta t$. The cumulative value starts from zero at each Step and excludes failed cutback trials. The time unit of `Q` is the Step `TUnit` in Transient analysis and the `*Environment` time dimension in Steady analysis; `VQ` has units of volume. These two requests are not available in `*Output`, `*Print`, or `*PostHistory`.

##### Example

```
*Surface, Type=Element, Name=DamSection
 2@DamElements

*Sensor, Type=SeepageFlowRate, Name=SectionFlow
 DamSection, Normal

*History, Name=section-flow
 TransientSeepage
 Q@SectionFlow, VQ@SectionFlow
```
