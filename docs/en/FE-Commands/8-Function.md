# 8. *Function { #8-function }

`*Function` defines a named function object. Defined functions are referenced by material-model envelopes, load time histories, and similar inputs. Names must be globally unique.

Function-related commands define relationships such as $y=f(x)$ or $y_1=f_1(x), y_2=f_2(x), ...$.

Some function types support DB sources. `TimeSignal` reads time-history DB records, and concrete-related function types create compressive, tensile, and time-dependent properties from concrete DB items.

- `*Function, Type=TimeSignal`: time-history DB
- `*Function, Type=ParabolaCEnv|HognestadCEnv|EC2CEnv|MPPCEnv`: concrete DB for compressive behavior
- `*Function, Type=MaekawaTEnv`: concrete DB for tensile behavior
- `*Function, Type=ConcreteTime`: concrete DB for time-dependent properties

See `*Function, Type=TimeSignal` for [TimeSignal DB input](#813-function-typetimesignal). The following sections describe the common concrete DB rules.

{: #81-function }

Define function

```
*Function, Type=type, UnitSystem=unitSystem, Name=name
  direct numeric dataline...

*Function, Type=type, Name=name
  DB item dataline...
```

##### Keyword line
!!! note ""
	- __TYPE=type:__ type of function
		* __MultiLinear:__ Multi-linear function
		* __DataCurve:__ Scalar X-Y data curve with optional logarithmic axes
		* __TimeSignal:__ Time signal. Multi-linear function with fixed step size. Supports both file source lines and `Bin/tools/db/timeSignal` DB source lines
		* __ResponseSpectrum:__ Response spectrum function generated from a `TimeSignal`, `KDS17`, or `KDS41` source
		* __String:__ function by mathematical expression
		* __ParabolaCEnv:__ section-analysis parabola concrete compressive envelope
		* __HognestadCEnv:__ Hognestad concrete compressive envelope
		* __EC2CEnv:__ EC2-family concrete compressive envelope
		* __MPPCEnv:__ Mander-Priestley-Park concrete compressive envelope
		* __MPPCIE:__ Mander-Priestley-Park concrete compressive inelastic strain
		* __MaekawaTEnv:__ Maekawa concrete tensile envelope
		* __ConcreteTime:__ concrete time-dependent function set for aging, creep, and shrinkage
	- __UnitSystem=unitSystem:__  Local UnitSystem used for a function defined by direct numeric datalines. It shall be specified in the four-field format force-length-time-temperature. This value is preserved as local metadata and is not an input-time error even when `*Environment, Type=UnitSystem` is not currently defined. If a global UnitSystem is available, it is interpreted through the local-to-global relationship when needed. If omitted, it is taken to be the same as the global UnitSystem. `Type=MPPCIE`, `Type=ConcreteTime`, `Type=ResponseSpectrum`, and concrete envelope DB item datalines do not support `UnitSystem`. For `Type=TimeSignal`, file source lines are interpreted in this unit system, while DB source lines are read in the record UnitSystem and converted into the function UnitSystem.
	- __Name=name:__ function name

## 8.1 Concrete DB { #concrete-db-overview }

Concrete DB items are not material names entered directly in a `Material` dataline. They are sources used in concrete `*Function` datalines to fill the parameters of the selected function model. The current built-in envelope DB item forms are `KDS-2026-C<fck>`, `ACI318-2025-C<fck>`, and `EC2-2004-C<fck>`; the built-in time-dependent DB item forms are `KDS-2026-C<fck>`, `EC2-2004-C<fck>`, and `ACI209-1992-C<fc>`. Each function type supports a specific subset of those DB standards, and a `UGeneric` material dataline references the generated function name instead of the DB item itself.

The first distinction is `ParabolaCEnv`. Its DB input is a separate section-analysis parabolic compression input. It does not use the DB-derived concrete material-property recipe introduced below: `fcm`, `Ec`, `Eci`, `ft`, and the per-model recipe mapping. The DB supplies section-analysis `fck`, `n`, `eco`, and `ecu`; the optional `alpha` token applies the design reduction to `fck`. `ACI318-2025-C<fck>` is not accepted by `ParabolaCEnv`.

By contrast, `HognestadCEnv`, `EC2CEnv`, `MPPCEnv`, and `MaekawaTEnv` use concrete mechanical properties derived from the DB item as inputs to Hyfeast's built-in recipes. `ConcreteTime` uses standard-dependent aging, creep, and shrinkage equations. The reference below is organized by standard so the mechanical properties and time-dependent properties are read together.

For concrete envelope functions, `Type` means the function model to create. The same `Type` is used for both direct numeric input and DB item input. For example, with `Type=ParabolaCEnv`, a dataline of `fck, n, eco, ecu, alpha` is direct numeric input, while `KDS-2026-C30` or `EC2-2004-C30` fills the section-analysis parameters of the same Parabola model from the DB. TimeSignal DB records also keep `Type=TimeSignal`; they are referenced by source lines in the form `DB, recordName[, scaleFactor]`.

Function inputs that use the concrete material DB require a prior global `*Environment, Type=UnitSystem`. DB source values are converted by the parser to the current global UnitSystem. These inputs do not allow `UnitSystem` on the keyword line; specifying it is an input error. TimeSignal DB source lines follow the unit metadata carried by each record; see the `Type=TimeSignal` [section](#813-function-typetimesignal) for details.

For concrete envelope DB item datalines, append `ToDirectForm` as the last token when the saved/formatted input should show the resolved numeric parameters. With `ToDirectForm`, the saved/formatted direct numeric form is written in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is attached to the keyword line. Without `ToDirectForm`, the DB item dataline is preserved and no local `UnitSystem` is attached to the keyword line. `HognestadCEnv`, `EC2CEnv`, and `MPPCEnv` also accept `EciCurve` before `ToDirectForm`; when omitted, `HognestadCEnv` and `EC2CEnv` are linearized from the origin to `0.4*fco` or `0.4*fcm` using `Ec`, while `MPPCEnv` derives the internal curve from the unconfined secant `Ec` and then linearizes to the current 0.4 strength point.

![](../../FE-Commands/media/8.2-0.svg)
**Fig. 8.2-0.** Concrete envelope initial curve option

Function-type DB dataline syntax is documented in the later `Type=` subsections. This front reference is limited to standard-specific properties and unit systems.

### 8.1.1 Common rules for concrete DB { #common-rules-for-concrete-db }

Each standard subsection below uses the same order.

- __DB item forms and source units:__ the envelope DB item name, the `ConcreteTime` item name when available, and the units used by the standard equations.
- __Mechanical envelope properties:__ the 28-day properties and strain coefficients used by concrete envelope functions.
- __ConcreteTime properties:__ the aging, creep, and shrinkage series for the same standard. These subsections do not repeat mechanical properties already defined above; they only add coefficients required by the time-dependent equations.

`ConcreteTime` stores six function series in the following order:

$$
\left[a_c(t),\;a_t(t),\;a_E(t),\;c_r(t-\tau),\;c_l(\tau),\;\varepsilon^{sh}(t)\right]
$$

For a user-defined function set, the intended material-level use is:

$$
f_c(t)=a_c(t)f_c(28)
$$

$$
f_t(t)=a_t(t)f_t(28)
$$

$$
E_c(t)=a_E(t)E_c(28)
$$

$$
C(t,\tau)=c_r(t-\tau)c_l(\tau)
$$

$$
\varepsilon^{sh}(t)=-e_{sh}(t)
$$

Shrinkage distinguishes positive shrinkage magnitudes from the signed shrinkage/swelling strain stored by Hyfeast. For a user-defined `shrinkage` Function, $e_{sh}(t)$ is a positive shrinkage magnitude. In the EC2 equations, $\varepsilon_{cd}$ and $\varepsilon_{ca}$ are positive magnitudes; in the ACI equations, $\varepsilon_{sh,u}$ is a positive magnitude. The final series $\varepsilon^{sh}(t)$ is the signed value stored by Hyfeast: contraction is stored as negative, and swelling is stored as positive. In the KDS equations, the computed $\varepsilon^{sh}(t)$ itself is used as the signed stored value; it is negative shrinkage for $RH<99\%$ and positive swelling for $RH\ge99\%$.

Here, $t$ is the concrete age, $\tau$ is the loading age, and $t-\tau$ is the creep duration. Standard and `User` `ConcreteTime` inputs evaluate these age variables in days, so a `Static, Quasi` step that uses them must specify `TUnit=day`. This does not imply changing the time field of the global `UnitSystem` to days. The function does not decide $\tau$; the later concrete material implementation supplies it from the analysis state.

Here $C(t,\tau)$ is creep compliance, not the dimensionless creep coefficient $\phi(t,\tau)$. If $c_r$ is dimensionless, $c_l$ has inverse-stress units.

The KDS and EC2 built-in creep equations use the same separated form. The duration part is dimensionless, and the loading-age part includes the elastic-modulus denominator. The standard-specific subsections give only $E_{ci,28}$, $\phi_{RH}$, and $\beta_H$.

$$
C(t,\tau)=c_r(\max(t-\tau,0))c_l(\tau)
$$

$$
\Delta t=\max(t-\tau,0)
$$

$$
c_r(\Delta t)=
\begin{cases}
0 & (\Delta t=0) \\
\left(\dfrac{\Delta t}{\beta_H+\Delta t}\right)^{0.3} & (\Delta t>0)
\end{cases}
$$

$$
c_l(\tau)=\dfrac{1}{E_{ci,28}}\phi_{RH}\dfrac{16.8}{\sqrt{f_{cm}}}\dfrac{1}{0.1+\tau^{0.2}}
$$

`ConcreteTime` does not allow keyword-line `UnitSystem`. A `User` dataline references existing function names and does not require a global UnitSystem at input time. The six referenced Functions are evaluated with day-based $x$ values supplied by `ConcreteTime`; therefore, a referenced Function must not define keyword-line `UnitSystem=...`.

`ConcreteTime` standard datalines require a global `*Environment, Type=UnitSystem`, but the input units of the standard equations are fixed to the units specified by each standard. EC2/KDS strengths are entered in MPa, ACI strength is entered in psi, EC2/KDS `h0` is entered in mm, ACI 209 `V/S` and `slump` are entered in inch, and time variables are entered in days. The parser does not convert these length inputs from the global length unit. Elastic moduli in the creep-compliance denominator are converted to the current global stress unit before storage.

### 8.1.2 KDS-2026 concrete DB { #kds-2026-concrete-db }

__DB item forms and source units.__ KDS envelope functions use `KDS-2026-C<fck>`; `ConcreteTime` uses the same `KDS-2026-C<fck>` item form. Strengths and elastic moduli are evaluated in MPa, length parameters in mm, and time variables in days.

__Mechanical envelope properties (`KDS-2026-C<fck>`).__

$$
f_{cm}=f_{ck}+\Delta f
$$

$$
\Delta f=
\begin{cases}
4 & (f_{ck} \le 40) \\
4 + 0.1(f_{ck}-40) & (40 < f_{ck} < 60) \\
6 & (f_{ck} \ge 60)
\end{cases}
$$

$$
E_c=8500\sqrt[3]{f_{cm}}\;[\mathrm{MPa}]
$$

$$
E_{ci}=E_c
$$

$$
f_t=f_{ctm}=0.30\,f_{cm}^{2/3}
$$

This $E_c$ expression applies the KDS normal-weight concrete assumption $m_c=2300\,\mathrm{kg/m^3}$; material density does not recompute it. Use direct numeric input when `fck` exceeds 90 MPa.

__EC2CEnv nonlinear-analysis strain coefficients.__ For KDS DB input, strengths are in MPa and strains are dimensionless:

$$
\varepsilon_{co}=\min\left(0.7 f_{cm}^{0.31},\,2.8\right)/1000
$$

$$
\varepsilon_{cu}=
\begin{cases}
0.0033 & (f_{ck}\le 40) \\
\left(3.3-0.1(f_{ck}-40)/10\right)/1000 & (40<f_{ck}\le 90)
\end{cases}
$$

__ConcreteTime properties (`KDS-2026-C<fck>`).__

The `KDS-2026-C<fck>` time-dependent equations use the $f_{cm}$ and $E_c$ defined above as the 28-day values. $h_0$ is evaluated in mm, and the time variables $t$, $\tau$, and $t_s$ are evaluated in days. The creep-compliance denominator uses the following initial modulus:

$$
E_{ci,28}=1.18E_c
$$

The age factors are:

$$
\beta_c(t)=\exp\left[\beta_{sc,a}\left(1-\sqrt{28/t}\right)\right] \quad (t>0)
$$

$$
a_c(t)=\beta_c(t)
$$

$$
a_t(t)=\beta_c(t)^{2/3}
$$

$$
a_E(t)=\sqrt{\beta_c(t)}
$$

The aging coefficient $\beta_{sc,a}$ is 0.35 for `Moist` and 0.15 for `Steam` with `Type1`, 0.40 and 0.40 with `Type2`, 0.25 and 0.12 with `Type3`, and 0.35 and 0.15 with `Type5`.

KDS creep uses the common KDS/EC2 separated form. Its humidity and size factors are:

$$
\phi_{RH}=1+\dfrac{1-RH/100}{0.1h_0^{1/3}}
$$

$$
\beta_H=\min\left(1.5\left[1+(0.012RH)^{18}\right]h_0+250,\;1500\right)
$$

In the KDS expression, $\varepsilon_s(f_{cm})$ and $\beta_s$ are positive, with $\beta_{RH}<0$ for $RH<99\%$ and $\beta_{RH}=0.25>0$ for $RH\ge99\%$. Therefore $\varepsilon^{sh}(t)$ is computed as negative shrinkage under ordinary drying conditions and positive swelling under near-saturated conditions, and the computed value is stored directly as the signed Hyfeast shrinkage/swelling strain without adding another leading minus sign.

$$
\varepsilon^{sh}(t)=
\begin{cases}
0 & (t<t_s) \\
\varepsilon_{sho}\beta_s(t-t_s) & (t\ge t_s)
\end{cases}
$$

$$
\varepsilon_{sho}=\varepsilon_s(f_{cm})\beta_{RH}
$$

$$
\varepsilon_s(f_{cm})=\left[160+10\beta_{sc,s}\left(9-f_{cm}/10\right)\right]10^{-6}
$$

$$
\beta_{RH}=
\begin{cases}
-1.55\left[1-\left(RH/100\right)^3\right] & (RH<99) \\
0.25 & (RH\ge 99)
\end{cases}
$$

$$
\beta_s(t-t_s)=\sqrt{\dfrac{t-t_s}{0.035h_0^2+(t-t_s)}}
$$

The shrinkage coefficient $\beta_{sc,s}$ is 4 for `Type2`, 5 for `Type1` or `Type5`, and 8 for `Type3`.

### 8.1.3 EC2-2004 concrete DB { #ec2-2004-concrete-db }

__DB item forms and source units.__ EC2 envelope functions use `EC2-2004-C<fck>`; `ConcreteTime` uses the same `EC2-2004-C<fck>` item form. Strengths and elastic moduli are evaluated in MPa, length parameters in mm, and time variables in days.

__Mechanical envelope properties (`EC2-2004-C<fck>`).__

$$
f_{cm}=f_{ck}+8
$$

$$
E_c=E_{cm}=22000\left(f_{cm}/10\right)^{0.3}
$$

$$
E_{ci}=1.05\,E_c
$$

$$
f_t=
\begin{cases}
0.30\,f_{ck}^{2/3} & (f_{ck} \le 50) \\
2.12\ln(1+f_{cm}/10) & (50 < f_{ck} \le 90)
\end{cases}
$$

Here `<fck>` is the EC2 cylinder strength in MPa. Use direct numeric input when `fck` exceeds 90 MPa.

__EC2CEnv nonlinear-analysis strain coefficients.__ For EC2 DB input, strengths are in MPa and strains are dimensionless:

$$
\varepsilon_{co}=\min\left(0.7 f_{cm}^{0.31},\,2.8\right)/1000
$$

$$
\varepsilon_{cu}=
\begin{cases}
0.0035 & (f_{ck}\le 50) \\
\left(2.8+27\left((98-f_{cm})/100\right)^4\right)/1000 & (50<f_{ck}\le 90)
\end{cases}
$$

__ConcreteTime properties (`EC2-2004-C<fck>`).__

The `EC2-2004-C<fck>` time-dependent equations use the $f_{cm}$ and $E_c=E_{cm}$ defined above as the 28-day values. $h_0$ is evaluated in mm, and the time variables $t$, $\tau$, and $t_s$ are evaluated in days. The creep-compliance denominator uses the following initial modulus:

$$
E_{ci,28}=1.05E_c
$$

The age factors are:

$$
\beta_{cc}(t)=\exp\left[s\left(1-\sqrt{28/t}\right)\right] \quad (t>0)
$$

$$
a_c(t)=\beta_{cc}(t)
$$

$$
a_t(t)=
\begin{cases}
\beta_{cc}(t) & (t<28) \\
\beta_{cc}(t)^{2/3} & (t\ge 28)
\end{cases}
$$

$$
a_E(t)=\beta_{cc}(t)^{0.3}
$$

The cement-class coefficient $s$ is 0.38 for `S`, 0.25 for `N`, and 0.20 for `R`.

EC2 creep uses the common KDS/EC2 separated form. Its humidity and size factors depend on the strength range.

For $f_{cm}\le 35$:

$$
\phi_{RH}=1+\dfrac{1-RH/100}{0.1h_0^{1/3}}
$$

$$
\beta_H=\min\left(1.5\left[1+(0.012RH)^{18}\right]h_0+250,\;1500\right)
$$

For $f_{cm}>35$:

$$
\alpha_1=\left(35/f_{cm}\right)^{0.7}
$$

$$
\alpha_2=\left(35/f_{cm}\right)^{0.2}
$$

$$
\alpha_3=\left(35/f_{cm}\right)^{0.5}
$$

$$
\phi_{RH}=\left(1+\dfrac{(1-RH/100)\alpha_1}{0.1h_0^{1/3}}\right)\alpha_2
$$

$$
\beta_H=\min\left(1.5\left[1+(0.012RH)^{18}\right]h_0+250\alpha_3,\;1500\alpha_3\right)
$$

The following $\varepsilon_{cd}$ and $\varepsilon_{ca}$ are positive shrinkage magnitudes from the EC2 equations. The shrinkage strain stored by Hyfeast is negative for contraction:

$$
\varepsilon^{sh}(t)=-\left(\varepsilon_{cd}(t,t_s)+\varepsilon_{ca}(t)\right)
$$

$$
\varepsilon_{cd}(t,t_s)=\beta_{ds}(t,t_s)\varepsilon_{cd,\infty}
$$

$$
\beta_{ds}(t,t_s)=
\begin{cases}
0 & (t<t_s) \\
\dfrac{t-t_s}{(t-t_s)+0.04h_0^{3/2}} & (t\ge t_s)
\end{cases}
$$

$$
\varepsilon_{cd,\infty}=0.85k_h\left[(220+110\alpha_{ds1})
\exp\left(-\alpha_{ds2}\dfrac{f_{cm}}{10}\right)\right]10^{-6}\beta_{RH}
$$

$$
\beta_{RH}=1.55\left[1-\left(RH/100\right)^3\right]
$$

$$
\varepsilon_{ca}(t)=\beta_{as}(t)\varepsilon_{ca,\infty}
$$

$$
\beta_{as}(t)=
\begin{cases}
0 & (t\le 0) \\
1-\exp(-0.2\sqrt{t}) & (t>0)
\end{cases}
$$

$$
\varepsilon_{ca,\infty}=2.5(f_{ck}-10)10^{-6}
$$

The drying shrinkage coefficients are $\alpha_{ds1}=3$ and $\alpha_{ds2}=0.13$ for `S`, $\alpha_{ds1}=4$ and $\alpha_{ds2}=0.12$ for `N`, and $\alpha_{ds1}=6$ and $\alpha_{ds2}=0.11$ for `R`.

The size factor $k_h$ is 1.00, 0.85, and 0.75 at $h_0=100$, 200, and 300 mm, respectively, and 0.70 for $h_0\ge500$ mm. Intermediate values are linearly interpolated.

### 8.1.4 ACI concrete DB { #aci-concrete-db }

__DB item forms and source units.__ ACI envelope functions use `ACI318-2025-C<fck>`, where `<fck>` represents the specified compressive strength $f'_c$ in psi. `ConcreteTime` uses `ACI209-1992-C<fc>`, also with $f'_c$ in psi. ACI 209 length correction equations are evaluated in inch, time variables are evaluated in days, and detailed `cementContent` is evaluated in $\mathrm{lb/yd^3}$.

__Mechanical envelope properties (`ACI318-2025-C<fck>`).__

$$
f_{cm}=f'_c
$$

$$
E_c=57000\sqrt{f'_c}\;[\mathrm{psi}],\quad w_c\approx145\,\mathrm{lb/ft^3}
$$

$$
E_{ci}=E_c
$$

$$
f_t=7.5\sqrt{f'_c}\;[\mathrm{psi}]
$$

Here `<fck>` is the ACI specified compressive strength $f'_c$ in psi. ACI DB items are used by `HognestadCEnv`, `MPPCEnv`, and `MaekawaTEnv`; they are not accepted by `ParabolaCEnv` or `EC2CEnv`.

__ConcreteTime properties (`ACI209-1992-C<fc>`).__

For `ACI209-1992-C<fc>`, $f'_c$ is evaluated in psi, detailed `cementContent` is evaluated in $\mathrm{lb/yd^3}$, and the time variables $t$, $\tau$, $t_s$, and `moistCuringDuration` are evaluated in days. `V/S` and `slump` are entered in inch, the standard unit used by the ACI 209 length correction equations; the parser does not convert them from the global length unit. The 28-day modulus $E_c(28)$ is the ACI mechanical-property $E_c$ above. In the ACI 209 correction equations, `V/S` is the volume-to-surface ratio in inch. The implemented age factor is normalized by its 28-day value:

$$
g(t)=\dfrac{t}{a+bt}
$$

$$
a_c(t)=\dfrac{g(t)}{g(28)}
$$

$$
a_t(t)=\sqrt{a_c(t)}
$$

$$
a_E(t)=\sqrt{a_c(t)}
$$

The ACI 209 coefficients are:

**Table 8.1** ACI 209 coefficients by curing and cement type

| curingType | cementType | $a$ | $b$ | $c$ | $d$ | $f$ |
|---|---|---:|---:|---:|---:|---:|
| `Moist` | `TypeI` | 4.0 | 0.85 | 1.25 | 0.118 | 35 |
| `Moist` | `TypeIII` | 2.3 | 0.92 | 1.25 | 0.118 | 35 |
| `Steam` | `TypeI` | 1.0 | 0.95 | 1.13 | 0.094 | 55 |
| `Steam` | `TypeIII` | 0.7 | 0.98 | 1.13 | 0.094 | 55 |

The dimensionless ACI 209 creep coefficient is converted to creep compliance with the loading-age elastic modulus:

$$
C(t,\tau)=c_r(\Delta t)c_l(\tau)
$$

$$
\Delta t=\max(t-\tau,0)
$$

$$
c_r(\Delta t)=
\begin{cases}
0 & (\Delta t=0) \\
\dfrac{\Delta t^{0.6}}{10+\Delta t^{0.6}} & (\Delta t>0)
\end{cases}
$$

$$
E_c(\tau)=a_E(\tau)E_c(28)
$$

$$
c_l(\tau)=\dfrac{2.35c\tau^{-d}\gamma_{RH,c}\gamma_{VS,c}\gamma_{add,c}}{E_c(\tau)}
$$

$$
\gamma_{RH,c}=1.27-0.0067RH
$$

$$
\gamma_{VS,c}=\dfrac{2}{3}\left[1+1.13\exp\left(-0.54V/S\right)\right]
$$

For the compact ACI form, $\gamma_{add,c}=$ `creepUltimateScale`. For the detailed ACI form:

$$
\gamma_{add,c}=\gamma_{sl,c}\gamma_{\psi,c}\gamma_{\alpha,c}
$$

$$
\gamma_{sl,c}=0.82+0.067s_l
$$

$$
\gamma_{\psi,c}=0.88+0.0024\psi
$$

$$
\gamma_{\alpha,c}=\max(1.0,\;0.46+0.09\alpha)
$$

Here, $V/S$ and $s_l$ are in inch, $\psi$ is fine aggregate percentage, and $\alpha$ is air content percentage.

In the ACI expression, $\varepsilon_{sh,u}$ is a positive ultimate shrinkage magnitude. The shrinkage strain stored by Hyfeast is negative for contraction, so the equation carries the leading minus sign.

$$
\varepsilon^{sh}(t)=
\begin{cases}
0 & (t<t_s) \\
-\dfrac{t-t_s}{f+(t-t_s)}\varepsilon_{sh,u} & (t\ge t_s)
\end{cases}
$$

$$
\varepsilon_{sh,u}=780\times10^{-6}\gamma_{RH,s}\gamma_{VS,s}\gamma_{add,s}
$$

$$
\gamma_{RH,s}=
\begin{cases}
1.4-0.01RH & (RH\le 80) \\
3.0-0.03RH & (RH>80)
\end{cases}
$$

$$
\gamma_{VS,s}=\max\left(0.2,\;1.2\exp(-0.12V/S)\right)
$$

For the compact ACI form, $\gamma_{add,s}=$ `shrinkageUltimateScale`. For the detailed ACI form:

$$
\gamma_{add,s}=\gamma_{mc}\gamma_{sl,s}\gamma_{\psi,s}\gamma_{cc,s}\gamma_{\alpha,s}
$$

$$
\gamma_{sl,s}=0.89+0.041s_l
$$

$$
\gamma_{\psi,s}=
\begin{cases}
0.30+0.014\psi & (\psi\le 50) \\
0.90+0.002\psi & (\psi>50)
\end{cases}
$$

$$
\gamma_{cc,s}=0.75+0.00036c_c
$$

$$
\gamma_{\alpha,s}=0.95+0.008\alpha
$$

Here, $c_c$ is cement content in $\mathrm{lb/yd^3}$. For `Steam` curing, $\gamma_{mc}=1.0$. For `Moist` curing, $\gamma_{mc}$ is 1.20, 1.10, 1.00, 0.93, 0.86, and 0.75 at `moistCuringDuration` values of 1, 3, 7, 14, 28, and 90 days, respectively; intermediate values are linearly interpolated.

## 8.2 *Function, Type=MultiLinear { #811-function-typemultilinear }

Multilinear function

```
*Function, Type=MultiLinear, Name=name
 x, y1, y2, ..., yn
 ...
```

##### First data line and subsequent data lines
!!! note ""
	- __x, y1, y2, ..., yn:__ Enter one or more points in the form `(x, y1, y2, ..., yn)`. All values must be finite, and every line must have the same number of Y values. X values must be non-decreasing; repeated X values are allowed.

The MultiLinear function defines the functions y1(x), y2(x), ... in the form of (x, y1(x), y2(x), ..., yn(x)).


##### Example

```
*Function, Type=MultiLinear, Name=func1
 0., 45.3
 2.802903E-3, 86.4
 7.26864E-3, 122.5

*Function, Type=MultiLinear, UnitSystem=kN-mm-s-K, Name=func2
 0., 45.3, 12.3
 2.802903E-3, 86.4, 5.1
 7.26864E-3, 122.5, 3.1
```

## 8.3 *Function, Type=DataCurve { #812-function-typedatacurve }

Scalar X-Y data curve with optional logarithmic axes

```
*Function, Type=DataCurve, UnitSystem=unitSystem, Name=name
 Cubic, inputScale, outputScale, Constant
 x, y
 ...
```

##### First data line
!!! note ""
	- __Cubic:__ Uses shape-preserving piecewise cubic Hermite interpolation. This is the only interpolation method currently supported.
	- __inputScale:__ `Linear` interpolates directly in $x$; `Log` interpolates in $u=\ln x$.
	- __outputScale:__ `Linear` interpolates directly in $y$; `Log` interpolates in $v=\ln y$.
	- __Constant:__ Values outside the data range use the nearest end value and have zero derivative. This is the only extrapolation method currently supported. At an end point itself, the cubic curve's one-sided derivative is used.

##### Second data line and subsequent data lines
!!! note ""
	- __x, y:__ Enter one scalar X-Y point per line. At least two points are required. All values must be finite and the X values must be strictly increasing. `Log` input requires $x>0$, and `Log` output requires $y>0$.

The interpolation is constructed after the selected axis transformations. The returned derivative is always with respect to the physical input $x$, including the required log-axis chain rule. Internal Y scaling rejects non-finite factors; a `Log` output curve also rejects non-positive factors and remains unchanged. `DataCurve` has one output series; use `MultiLinear` when one X column must define multiple Y series.

##### Example

```
*Function, Type=DataCurve, Name=relativeHCF
 Cubic, Log, Log, Constant
 0.01, 1.0
 0.1, 0.3
 1.0, 0.002
```

## 8.4 *Function, Type=TimeSignal { #813-function-typetimesignal }

Time signal. Multi-linear function with fixed step size

```
*Function, Type=TimeSignal, UnitSystem=unitSystem, Name=name
 dtime|auto, ntime|auto
 file, nseries, scaleFactor, skipRows[, quantity]
 DB, recordName[, scaleFactor]
 ...
```

##### First data line
!!! note ""
	- __dtime:__ Time step or `auto` (required). `auto` is allowed only when at least one DB source line is provided, and it is resolved from the DB record dtime. When multiple DB records are listed, all DB record dtime values shall match after conversion to the reference UnitSystem.
	- __ntime:__ Number of time data or `auto` (required). With `auto`, ntime is set to the length of the longest loaded time series. If the number of rows in the read data exceeds ntime, the extra rows are ignored. If it is less than ntime, the remaining values are padded with zeros.

##### Second data line and subsequent data lines
!!! note ""
	- __file:__ File to be read (required). A text file with values separated by commas, spaces, etc., or an npy file.
	- __nseries:__ Number of time series in the file (optional, default 1). For npy files, the number of columns must be the same.
	- __scaleFactor:__ Factor applied to the file values (optional, default 1).
	- __skipRows:__ Number of rows to skip at the beginning of the file (optional, default 0). Ignored for npy files.
	- __quantity:__ Signal quantity class for the file source line (optional). Allowed values are `acc`/`acceleration`, `vel`/`velocity`, `disp`/`displacement`, and `other`/`others`/`dimensionless`. When omitted, Signal Analysis uses the common DB record quantity if the TimeSignal also contains DB source lines; otherwise it treats the file source as `acceleration`.
	- __DB:__ Literal keyword that references a DB record in the installation folder's `Bin/tools/db/timeSignal`.
	- __recordName:__ DB record name defined in `Bin/tools/db/timeSignal` (required).
	- __scaleFactor:__ Optional user multiplier applied to all Y-series from that record after DB normalization (optional, default 1).

The TimeSignal function, suitable for representing time histories, can be understood as a multi-linear function with fixed interval x values. File source line data is read with values separated by delimiters (comma, space, tab, newline). Each file consists of nseries time series data. It reads ntime entries for each of the nseries data. If the file has fewer data entries, the missing values are filled with zeros. At time 0, the value is assumed to be 0, and the first value given in the data corresponds to the value at time dt. The final value corresponds to the value at time ntime*dt.

![](../../FE-Commands/media/8.2-1.png)
**Fig. 8.2-1.** TimeSignal function

A DB source line is written as `DB, recordName[, scaleFactor]`. The DB metadata defines the source file, quantity, local UnitSystem, `dtime`, `ntime`, `nseries`, `sourceScaleFactor`, and `skipRows`. When multiple DB records are listed in one TimeSignal, their quantities may differ, and dtime shall match after conversion to the reference UnitSystem. DB record UnitSystems may differ. The resulting series order follows the source-line order. The keyword-line `UnitSystem` is the interpretation basis for file source lines and the target function UnitSystem for DB source conversion. DB source lines are read in the record UnitSystem, then converted into the function UnitSystem according to each record quantity before storage. A pure DB TimeSignal with no keyword `UnitSystem` preserves the first DB record UnitSystem as function metadata. File source lines and DB source lines may be mixed in the same TimeSignal. The following rules apply to TimeSignal DB source-line UnitSystems.

	- A `DB, recordName[, scaleFactor]` source line does not require a global `*Environment, Type=UnitSystem`.
	- If the keyword line has `UnitSystem=U`, file source lines are interpreted in `U`. DB source lines are read in the record UnitSystem, then converted into `U` according to the record quantity before being stored in the function.
	- If the keyword line has no `UnitSystem` and a global UnitSystem exists, file source lines are interpreted in the global UnitSystem. DB source lines are read in the record UnitSystem, then converted into the global/function UnitSystem before being stored.
	- If the keyword line has no `UnitSystem` and all source lines are DB lines, the function metadata is stored with the first DB record UnitSystem, and the remaining DB source lines are converted into that UnitSystem.
	- If the keyword line has no `UnitSystem`, no global UnitSystem exists, and file and DB source lines are mixed, the input is rejected because there is no reference UnitSystem.
	- It is not an input error for the keyword `UnitSystem` and DB record UnitSystem to differ. Multiple DB record UnitSystems and quantities may also differ, but their dtime shall match after conversion.
	- If source lines have different quantities, the TimeSignal definition is still valid. Signal Analysis and preview features may restrict operations that require a single physical quantity.

For example, the following input is valid without a global UnitSystem. The function metadata is stored with the UnitSystem of the `elcentro_chopra` record.

```inp
*Function, Type=TimeSignal, Name=EQ
 auto, auto
 DB, elcentro_chopra
```

In the following input, `my_acc.txt` is interpreted as a `kN-mm-s-K` file source, while the `elcentro_chopra` DB values are converted from the record UnitSystem into `kN-mm-s-K` before being stored in the same TimeSignal.

```inp
*Function, Type=TimeSignal, UnitSystem=kN-mm-s-K, Name=EQ
 auto, auto
 my_acc.txt
 DB, elcentro_chopra
```


TimeSignal DB paths are relative to the [installation folder](../index.html#distribution-folder). DB records are loaded from the built-in factory catalog at `Bin/tools/db/timeSignal/catalog.yml` and, when present, the user catalog at `Bin/tools/db/timeSignal/user/catalog.yml`. In hfStudio, the TimeSignal DB dialog can register a text or `.npy` time-history file as a user DB record with `Add Record...`; the source copy is stored under `Bin/tools/db/timeSignal/user/files/`. Before switching to a new version's installation folder, back up the whole `Bin/tools/db/timeSignal/user/` folder and copy it to the same relative path in the new installation folder. Separately, `KDS17` and `KDS41` in `Type=ResponseSpectrum` are built-in design-spectrum DB-style sources; they are formula sources and do not use an external DB file.

In the time data file, any content after `#` is ignored (comment).


##### Example

```
*Function, Type=TimeSignal, UnitSystem=N-m-s-K, Name=EqAcc
 0.02, 1024              # dt, ntime
 elcenX.dat, 1, 3.01, 0, acc      # file, nseries, scaleFactor, skipRows, quantity
 elcenYZ.dat, 2, 3.01, 4, acc      # dataFile, nseries, scaleFactor, skipRows, quantity

*Function, Type=TimeSignal, Name=LomaPrietaMotion90
 auto, auto
 DB, RSN765_LOMAP_G01090.AT2
 DB, RSN765_LOMAP_G01090.VT2
 DB, RSN765_LOMAP_G01090.DT2

*Function, Type=TimeSignal, Name=ScaledElCentro
 auto, auto
 DB, elcentro_chopra, 0.5
```


## 8.5 *Function, Type=ResponseSpectrum { #814-function-typeresponsespectrum }

Response spectrum function generated as a single-series period function.

```
*Function, Type=ResponseSpectrum, Name=name
 TimeSignal, timeSignalName, seriesIndex, dampingRatio
 Linear|Log, Tmin, Tmax, nPeriod[, ToDirectForm]

*Function, Type=ResponseSpectrum, Name=name
 KDS17|KDS41, siteClass, effectiveGroundAcceleration[, dampingRatio]
[ Linear|Log, Tmin, Tmax, nPeriod]
```

##### First dataline for TimeSignal
!!! note ""
    - __TimeSignal:__ Generates the response spectrum from an existing `*Function, Type=TimeSignal`.
    - __timeSignalName:__ Existing `TimeSignal` function name. The selected signal is interpreted as acceleration. For each period, the peak relative displacement $S_d$ of the single-degree-of-freedom response is computed, and the pseudo-acceleration $S_a=\omega^2S_d$ is stored as $S_a/g$.
    - __seriesIndex:__ TimeSignal series index, 1-based.
    - __dampingRatio:__ For `TimeSignal`, the required damping ratio used in the single-degree-of-freedom response calculation.

##### Second dataline for TimeSignal
!!! note ""
    - __Linear|Log, Tmin, Tmax, nPeriod:__ `Linear|Log` selects the generated period-grid spacing; `Tmin` and `Tmax` define the generated period range in seconds; `nPeriod` is the number of generated period points.
    - __ToDirectForm:__ Optional output flag that prints the generated curve as `Type=MultiLinear`. It does not change the analysis result.

##### First dataline for KDS17|KDS41
!!! note ""
    - __KDS17:__ Generates the standard design response spectrum for design ground motions in KDS 17 10 00. `S1` uses the rock-site expression, while `S2` to `S5` use the soil-site amplification expression.
    - __KDS41:__ Generates the building design response acceleration spectrum in KDS 41 17 00. `S1` to `S5` use the building-code $F_a$, $F_v$ tables and the $2/3$ design-level factor.
    - __siteClass:__ KDS site class. `S1`, `S2`, `S3`, `S4`, or `S5`. For `KDS17`, `S1` is the rock site and `S2` to `S5` are soil sites.
    - __effectiveGroundAcceleration:__ The coefficient $S$ entered in g. For `KDS17`, this is the effective horizontal ground acceleration for the selected design ground-motion level. When it is determined by the administrative-zone method, use the seismic zone factor $Z$ and the risk factor $I$ for the selected mean return period, so $S=Z\times I$. For `KDS41`, this is the effective ground acceleration of the 2400-year maximum considered earthquake.
    - __dampingRatio:__ Optional only for `KDS17` with `siteClass=S1`; default is `0.05`. When specified, it must be at least `0.005`. Enter it as a ratio, so 5% is `0.05`. `KDS41` and `KDS17` with `S2` to `S5` use only the default 5% spectrum and do not accept this token.

##### Second dataline for KDS17|KDS41 (optional)
!!! note ""
    - __Linear|Log, Tmin, Tmax, nPeriod:__ `Linear|Log` selects the generated period-grid spacing; `Tmin` and `Tmax` define the generated period range in seconds; `nPeriod` is the number of generated period points. If this line is present, the generated curve is printed as `Type=MultiLinear`.

For `TimeSignal` sources, the period grid dataline is required because the response spectrum is generated on that period grid. For KDS sources, the period grid dataline is optional. If it is omitted, the function keeps the KDS closed-form expression and evaluates that expression during analysis. If it is present, the KDS expression is sampled on the given grid and stored as direct `MultiLinear` data; values outside the generated range use the nearest end value. Use `*Spectrum`'s `scaleFactor` for direction-specific scaling such as a vertical-to-horizontal ratio. For `KDS17` soil sites, however, do not treat any vertical-to-horizontal ratio as a fixed built-in rule; define a separate spectrum or scale according to the applicable standard and engineering judgment. Any `dampingRatio` in this function is separate from the `dampingRatio` of `*Spectrum`; the latter is used for CQC modal combination.

For `KDS17` with `S1`, the rock-site standard design response spectrum is defined directly:

$$
T_0=0.06,\quad T_s=0.3,\quad T_L=3.0
$$

$$
\frac{S_a}{g}=
\begin{cases}
(1+30T)S, & 0 \le T \le T_0 \\
2.8S, & T_0 < T \le T_s \\
\frac{0.84S}{T}, & T_s < T \le T_L \\
\frac{2.52S}{T^2}, & T > T_L
\end{cases}
$$

When the optional `dampingRatio` is specified for `KDS17` with `S1`, the damping correction below is multiplied into the rock-site spectrum. Here $\xi$ is the ratio entered in the dataline.

$$
C_\xi^\ast=\left(\frac{6.42}{1.42+100\xi}\right)^{0.48},\quad
C_\xi(T)=
\begin{cases}
1+(C_\xi^\ast-1)\frac{T}{T_0}, & 0 < T < T_0 \\
C_\xi^\ast, & T \ge T_0
\end{cases}
$$

For `KDS17` with `S2` to `S5`, use the soil-site spectrum below for 5% damping. It starts from $F_aS$ at $T=0$ and reaches $2.5F_aS$ at $T_0$. This function currently supports only $\xi=0.05$ for `KDS17` soil sites.

$$
\begin{aligned}
T_s &= \frac{F_v}{2.5F_a}, &
T_0 &= 0.2T_s, &
T_L &= 3.0
\end{aligned}
$$

$$
\frac{S_a}{g}=
\begin{cases}
F_aS\left(1+1.5\frac{T}{T_0}\right), & 0 \le T \le T_0 \\
2.5F_aS, & T_0 < T \le T_s \\
\frac{F_vS}{T}, & T_s < T \le T_L \\
\frac{F_vST_L}{T^2}, & T > T_L
\end{cases}
$$

For `KDS41`, use the design response acceleration spectrum below for 5% damping. Here $S$ is the effective ground acceleration of the 2400-year maximum considered earthquake, and the $2/3$ design-level factor is applied when forming $S_{DS}$ and $S_{D1}$. This function currently supports only $\xi=0.05$ for `KDS41`.

$$
\begin{aligned}
S_{DS} &= \frac{2}{3}(2.5F_aS), &
S_{D1} &= \frac{2}{3}F_vS, &
T_0 &= 0.2\frac{S_{D1}}{S_{DS}}, &
T_s &= \frac{S_{D1}}{S_{DS}}, &
T_L &= 5.0
\end{aligned}
$$

$$
\frac{S_a}{g}=
\begin{cases}
S_{DS}\left(0.6\frac{T}{T_0}+0.4\right), & 0 \le T \le T_0 \\
S_{DS}, & T_0 < T \le T_s \\
\frac{S_{D1}}{T}, & T_s < T \le T_L \\
\frac{S_{D1}T_L}{T^2}, & T > T_L
\end{cases}
$$

For `KDS17` soil sites and for `KDS41`, $F_a$ and $F_v$ are read from the site-class table below. Values between $S=0.1$, $0.2$, and $0.3$ are linearly interpolated; values outside this tabulated range use the nearest tabulated value. `KDS17` soil sites use only rows `S2` to `S5`; `KDS41` uses rows `S1` to `S5`.

**Table 8.2** Short- and long-period site amplification factors by site class

| Site | $F_a$ at $S=0.1,0.2,0.3$ | $F_v$ at $S=0.1,0.2,0.3$ |
| --- | --- | --- |
| `S1` | 1.12, 1.12, 1.12 | 0.84, 0.84, 0.84 |
| `S2` | 1.40, 1.40, 1.30 | 1.50, 1.40, 1.30 |
| `S3` | 1.70, 1.50, 1.30 | 1.70, 1.60, 1.50 |
| `S4` | 1.60, 1.40, 1.20 | 2.20, 2.00, 1.80 |
| `S5` | 1.80, 1.30, 1.30 | 3.00, 2.70, 2.40 |

![](../../FE-Commands/media/8.2-2-kds-response-spectrum.png)
**Fig. 8.2-1a.** KDS17 rock-site, KDS17 soil-site, and KDS41 response spectrum schematics.

##### Example

```inp
*Function, Type=TimeSignal, Name=ELCEN
 auto, auto
 DB, elcentro_chopra

*Function, Type=ResponseSpectrum, Name=ELCEN_RS
 TimeSignal, ELCEN, 1, 0.05
 Linear, 0.02, 5.0, 100, ToDirectForm

*Function, Type=ResponseSpectrum, Name=KDS17_S3
 KDS17, S3, 0.154

*Function, Type=ResponseSpectrum, Name=KDS17_S1_D02
 KDS17, S1, 0.154, 0.02

*Function, Type=ResponseSpectrum, Name=KDS41_S1
 KDS41, S1, 0.22

*Function, Type=ResponseSpectrum, Name=KDS41_S1_DIRECT
 KDS41, S1, 0.22
 Linear, 0.02, 5.0, 100
```


## 8.6 *Function, Type=String { #815-function-typestring }

Define function by mathematical expression

```
*Function, Type=STRING, UnitSystem=unitSystem, Name=name
  expression[, min, max][, S=scale]
```

##### First data line
!!! note ""
	- __expression:__ Expression in the independent variable x, such as `sin(x)+1`. If the expression itself contains a comma, as in `pow(x,n)`, enclose it in double quotes: `"pow(x,2)"`.
	- __min,max:__ Range of the function (optional). The function value is zero outside the range. If both are omitted, no range check is performed.
	- __S=scale:__ Factor applied to the function value (optional, default 1).


Supported mathematical functions: `sin(x)`, `cos(x)`, `tan(x)`, `acos(x)`, `atan(x)`, `cosh(x)`, `sinh(x)`, `tanh(x)`, `abs(x)`, `exp(x)`, `log(x)`, `log10(x)`, `sqrt(x)`, `step(x)`, `sgn(x)`, `pow(x,n)`, `min(x,y)`, and `max(x,y)`. The constants `pi`, `e`, `deg` ($\pi/180$), and `g0` (standard gravity) are available. `g0` is converted to the units of this function: the `UnitSystem=` value when it is given, otherwise the unit system where the function is defined.


##### Example

```
*Function, Type=String, Name=Half-sine
 sin(2*pi/1.2*x), 0., 0.6
```

## 8.7 *Function, Type=ParabolaCEnv { #816-function-typeparabolacenv }

Define the stress-strain compressive envelope for cross-sectional design as specified by EC2 and KDS.


```
*Function, Type=ParabolaCEnv, UnitSystem=unitSystem, Name=name
  fck, n, eco, ecu[, alpha]

*Function, Type=ParabolaCEnv, Name=name
  KDS-2026-C<fck>|EC2-2004-C<fck>[, alpha][, ToDirectForm]
```

##### First data line
!!! note ""
	- __fck:__ design compressive strength,  (required)
	- __n:__ shape factor (required)
	- __eco:__ peak strain (optional, 0.002)
	- __ecu:__ ultimate strain (optional, always set to max(eco, ecu) )
	- __alpha:__ reduction factor multiplied by `fck` (optional, default 1.0)
	- __KDS-2026-C&lt;fck&gt; or EC2-2004-C&lt;fck&gt;:__ Concrete DB item accepted by `ParabolaCEnv`. It can be used instead of the numeric dataline when keyword `UnitSystem` is omitted and a global UnitSystem is defined. Both standards fill the direct numeric `fck` field; `n`, `eco`, and `ecu` follow the equations below; `alpha` is read from the dataline or defaults to 1.0. These values are section-analysis compression relation parameters and should not be mixed with general compressive envelope material properties.
	- __ToDirectForm:__ Optional output option for DB item datalines. It must be the last token. When specified, saved/formatted output writes the resolved numeric dataline in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is printed on the keyword line. If omitted, the DB item dataline is preserved.


The curve given as

$$
f_c=
\begin{cases}
\alpha f_{ck}\left[1-\left(1-\dfrac{\epsilon_c}{\epsilon_{co}}\right)^n\right] & (\epsilon_c\le\epsilon_{co}) \\
\alpha f_{ck} & (\epsilon_{co}<\epsilon_c\le\epsilon_{cu})
\end{cases}
$$

Hyfeast returns zero for $\epsilon_c > \epsilon_{cu}$ and does not append a tail branch.

`ParabolaCEnv` does not use `Ec` or `Eci`. The curve is a section-design parabola-rectangle relation, and the peak stress is $\alpha f_{ck}$.

For DB input, the item strength is used as `fck` and `alpha` controls the design reduction. The DB item supplies the following section-design shape parameters, with `fck` in MPa:

KDS-2026:

$$
n=
\begin{cases}
2.0 & (f_{ck} \le 40) \\
1.2 + 1.5\left((100-f_{ck})/60\right)^4 & (40 < f_{ck} \le 90)
\end{cases}
$$

$$
\varepsilon_{co}=
\begin{cases}
0.002 & (f_{ck} \le 40) \\
0.002 + 0.0001(f_{ck}-40)/10 & (40 < f_{ck} \le 90)
\end{cases}
$$

$$
\varepsilon_{cu}=
\begin{cases}
0.0033 & (f_{ck} \le 40) \\
0.0033 - 0.0001(f_{ck}-40)/10 & (40 < f_{ck} \le 90)
\end{cases}
$$

EC2-2004:

$$
n=
\begin{cases}
2.0 & (f_{ck} \le 50) \\
1.4 + 23.4\left((90-f_{ck})/100\right)^4 & (50 < f_{ck} \le 90)
\end{cases}
$$

$$
\varepsilon_{co}=
\begin{cases}
0.002 & (f_{ck} \le 50) \\
\left(2.0 + 0.085(f_{ck}-50)^{0.53}\right)/1000 & (50 < f_{ck} \le 90)
\end{cases}
$$

$$
\varepsilon_{cu}=
\begin{cases}
0.0035 & (f_{ck} \le 50) \\
\left(2.6 + 35\left((90-f_{ck})/100\right)^4\right)/1000 & (50 < f_{ck} \le 90)
\end{cases}
$$

For KDS strength-design section checks, use $\alpha=0.85$. For KDS limit-state design, use $\alpha=0.85\phi_c$; $\phi_c=0.65$ for ultimate load combinations and $\phi_c=1.0$ for extreme-event, service, or fatigue load combinations. For EC2, use $\alpha=\alpha_{cc}/\gamma_C$; $\alpha_{cc}$ is a national parameter, typically between 0.8 and 1.0, and $\gamma_C$ is 1.5 for persistent/transient situations or 1.2 for accidental situations.

![](../../FE-Commands/media/8.2-2.svg)
**Fig. 8.2-2.** ParabolaCEnv function

##### Example

```
*Function, Type=ParabolaCEnv, Name=ParabolaTest1
  27, 1.8, 0.00203, 0.0033, 0.85     #  fck, n, eco, ecu, alpha

*Function, Type=ParabolaCEnv, Name=KDSC30Section
  KDS-2026-C30, 0.85
```


## 8.8 *Function, Type=HognestadCEnv { #817-function-typehognestadcenv }

Define the compressive envelope of concrete based on Hognestad's curve.


```
*Function, Type=HognestadCEnv, Name=name
  fco, Ec, ecu[, EciCurve]

*Function, Type=HognestadCEnv, Name=name
  KDS-2026-C<fck>|ACI318-2025-C<fck>|EC2-2004-C<fck>[, EciCurve][, ToDirectForm]
```

##### First data line
!!! note ""
	- __fco:__ compressive strength (required)
	- __Ec:__ secant modulus to `0.4*fco` (required)
	- __ecu:__ ultimate strain (required for direct numeric input; DB input uses 0.003 for ACI and the standard `ecu` for KDS/EC2)
	- __EciCurve:__ Optional curve-shape flag. If omitted, the curve is linear from the origin to `0.4*fco` with slope `Ec`; if specified, the original Hognestad parabola is used from the origin.
	- __KDS-2026-C&lt;fck&gt;, ACI318-2025-C&lt;fck&gt;, or EC2-2004-C&lt;fck&gt;:__ Concrete DB item. It can be used instead of the numeric dataline when keyword `UnitSystem` is omitted and a global UnitSystem is defined. ACI fills direct numeric `fco` and `ecu` with `f'c` and `0.003`. KDS/EC2 fill `fco` and `ecu` with DB-derived `fcm` and the standard `ecu`. All standards use the DB-derived secant modulus for `Ec`.
	- __ToDirectForm:__ Optional output option for DB item datalines. It must be the last token. When specified, saved/formatted output writes the resolved numeric dataline in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is printed on the keyword line. If omitted, the DB item dataline is preserved.

Hognestad's compressive envelope of concrete is given as

$$
f_c=
\begin{cases}
f_{co}\left[2\dfrac{\epsilon_c}{\epsilon_{co}}-\left(\dfrac{\epsilon_c}{\epsilon_{co}}\right)^2\right] & (\epsilon_c\le\epsilon_{co}) \\
f_{co}-0.15 f_{co}\dfrac{\epsilon_c-\epsilon_{co}}{\epsilon_{20}-\epsilon_{co}} & (\epsilon_{co}<\epsilon_c\le\epsilon_{20}) \\
0.85 f_{co} & (\epsilon_{20}<\epsilon_c\le\epsilon_{cu})
\end{cases}
$$


For the entered secant modulus `Ec`, Hyfeast derives the internal initial tangent and peak strain as

$$
E_{ci}=5(1-\sqrt{0.6})E_c,\qquad
\epsilon_{co}=2f_{co}/E_{ci}
$$

Hyfeast uses the internal value `epsilon20=0.003`; direct numeric input and DB output do not include `epsilon20`.
By default, the curve segment from the origin to `0.4*fco` is replaced by a straight line with slope `Ec`. When `EciCurve` is specified, the original parabolic curve is used from the origin.

![](../../FE-Commands/media/8.2-3.svg)
**Fig. 8.2-3.** Hognestad concrete compressive envelope


##### Example

```
*Function, Type=HognestadCEnv, Name=HognestadTest1
 25., 23500., 0.003

*Function, Type=HognestadCEnv, UnitSystem=kN-mm-s-K, Name=HognestadTest2
 25., 23500., 0.0032, EciCurve

*Function, Type=HognestadCEnv, Name=HognestadTest3
 25., 23500., 0.0032

*Function, Type=HognestadCEnv, Name=KDSC30Hognestad
 KDS-2026-C30, EciCurve, ToDirectForm
```

## 8.9 *Function, Type=EC2CEnv { #818-function-typeec2cenv }

Defines an EC2-family concrete compressive envelope.

```
*Function, Type=EC2CEnv, UnitSystem=unitSystem, Name=name
 fcm, Ec, eco, ecu[, EciCurve]

*Function, Type=EC2CEnv, Name=name
 KDS-2026-C<fck>|EC2-2004-C<fck>[, EciCurve][, ToDirectForm]
```

##### First data line
!!! note ""
	- __fcm:__ compressive strength (required)
	- __Ec:__ secant modulus to `0.4*fcm` (required)
	- __eco:__ strain at peak concrete strength (required)
	- __ecu:__ ultimate strain (required)
	- __EciCurve:__ Optional curve-shape flag. If omitted, the curve is linear from the origin to `0.4*fcm` with slope `Ec`; if specified, the EC2-family curve is used from the origin.
	- __KDS-2026-C&lt;fck&gt; or EC2-2004-C&lt;fck&gt;:__ Concrete DB item accepted by `EC2CEnv`. It can be used instead of the numeric dataline when keyword `UnitSystem` is omitted and a global UnitSystem is defined. `<fck>` is the compressive strength in MPa. The DB item supplies `fcm`, `Ec`, and the nonlinear-analysis `eco` and `ecu` coefficients.
	- __ToDirectForm:__ Optional output option for DB item datalines. It must be the last token. When specified, saved/formatted output writes the resolved numeric dataline in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is printed on the keyword line. If omitted, the DB item dataline is preserved.

The EC2-family curve is

$$
f_c=f_{cm}\frac{k\eta-\eta^2}{1+(k-2)\eta},
\qquad
\eta=\frac{\epsilon_c}{\epsilon_{co}},
\qquad
0\le\epsilon_c\le\epsilon_{cu}
$$

Hyfeast returns zero beyond `ecu`.

For the entered secant modulus `Ec`, Hyfeast first computes the strain at the 0.4-strength point:

$$
\epsilon_{0.4}=\frac{0.4 f_{cm}}{E_c}, \qquad
x_{0.4}=\frac{\epsilon_{0.4}}{\epsilon_{co}}
$$

The internal initial tangent is then selected so that the EC2-family curve passes through $(\epsilon_{0.4},0.4f_{cm})$:

$$
k=\frac{0.4-0.8x_{0.4}+x_{0.4}^2}{0.6x_{0.4}},
\qquad
E_{ci}=k\frac{f_{cm}}{\epsilon_{co}}
$$

Here $k=E_{ci}\epsilon_{co}/f_{cm}$. When `EciCurve` is omitted, $\epsilon_{0.4}$ is the end of the initial straight segment with slope `Ec`; when `EciCurve` is specified, the curve uses the derived $E_{ci}$ from the origin.

![](../../FE-Commands/media/8.2-4.svg)
**Fig. 8.2-4.** EC2-family concrete compressive envelope


##### Example

```
*Function, Type=EC2CEnv, Name=EC2CEnvTest1
 25., 23500., 0.002, 0.0035   #  fcm, Ec, eco, ecu

*Function, Type=EC2CEnv, Name=EC2CEnvTest2
 25., 23500., 0.002, 0.0035, EciCurve     #  fcm, Ec, eco, ecu

*Function, Type=EC2CEnv, Name=EC2C30C
 EC2-2004-C30, EciCurve
```

## 8.10 *Function, Type=MPPCEnv { #819-function-typemppcenv }

Define the compressive envelope of concrete based on the Mander, Priestley, and Park model.


```
*Function, Type=MPPCEnv, Name=name
  fco, Ec, eco, ecu, fcc, esp[, EciCurve]

*Function, Type=MPPCEnv, Name=name
  KDS-2026-C<fck>|ACI318-2025-C<fck>|EC2-2004-C<fck>[, EciCurve][, ToDirectForm]
```

##### First data line
!!! note ""
	- __fco:__ unconfined compressive strength (required)
	- __Ec:__ unconfined secant modulus to `0.4*fco` (required)
	- __eco:__ strain at peak strength of unconfined concrete (optional, default 0.002)
	- __ecu:__ ultimate strain  (optional, default 2*eco)
	- __fcc:__ confined compressive strength. (optional, default fco)
	- __esp:__ spalling strain  (optional, default ecu). A straight spalling branch from `ecu` to `esp` is used only when `esp` is greater than `ecu`; Hyfeast returns zero beyond `esp`.
	- __EciCurve:__ Optional curve-shape flag. If omitted, the curve is linear from the origin to `0.4*fco` or `0.4*fcc` with the derived secant slope; if specified, the Mander-Priestley-Park curve is used from the origin.
	- __KDS-2026-C&lt;fck&gt;, ACI318-2025-C&lt;fck&gt;, or EC2-2004-C&lt;fck&gt;:__ Concrete DB item. It can be used instead of the numeric dataline when keyword `UnitSystem` is omitted and a global UnitSystem is defined. DB input assumes unconfined concrete. ACI fills `fco=f'c`, `eco=0.002`, and `ecu=0.003`; KDS/EC2 fill `fco=fcm`, `eco=standard value`, and `ecu=standard value`. All standards use the DB-derived secant modulus for `Ec`, set `fcc=fco`, and set `esp=ecu`.
	- __ToDirectForm:__ Optional output option for DB item datalines. It must be the last token. When specified, saved/formatted output writes the resolved numeric dataline in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is printed on the keyword line. If omitted, the DB item dataline is preserved.



The Mander-Priestley-Park model can define both the confined and unconfined concrete model.

For the unconfined input values, Hyfeast interprets `Ec` as the secant modulus to `0.4*fco`:

$$
E_{sec,0}=\frac{f_{co}}{\epsilon_{co}}, \qquad
\epsilon_{0.4,0}=\frac{0.4 f_{co}}{E_c}, \qquad
x_{0.4,0}=\frac{\epsilon_{0.4,0}}{\epsilon_{co}}
       =0.4\frac{E_{sec,0}}{E_c}
$$

The Mander-Priestley-Park stress ratio is

$$
\frac{f_c}{f_{cc}}=
\frac{x r}{r-1+x^r},
\qquad
r=\frac{E_{ci}}{E_{ci}-E_{sec}}
$$

Hyfeast solves the unconfined equation below for $r_0$, then derives the internal initial tangent:

$$
0.4=\frac{x_{0.4,0} r_0}{r_0-1+x_{0.4,0}^{r_0}},
\qquad
E_{ci}=\frac{r_0}{r_0-1}E_{sec,0}
$$

The direct input must satisfy $E_c \ge E_{sec,0}$. If `fcc` differs from `fco`, the same $E_{ci}$ is used for the confined curve. Hyfeast computes

$$
\epsilon_{cc}=\epsilon_{co}\left(1+5\left(\frac{f_{cc}}{f_{co}}-1\right)\right),
\qquad
E_{sec,c}=\frac{f_{cc}}{\epsilon_{cc}},
\qquad
r_c=\frac{E_{ci}}{E_{ci}-E_{sec,c}}
$$

and solves $0.4=x_{0.4,c}r_c/(r_c-1+x_{0.4,c}^{r_c})$. The transition strain used by the default linearized branch is then

$$
\epsilon_{0.4,c}=x_{0.4,c}\epsilon_{cc}, \qquad
E_{c,\mathrm{linear}}=\frac{0.4f_{cc}}{\epsilon_{0.4,c}}
$$

When `EciCurve` is omitted, the curve is linear from the origin to this current 0.4-strength point. When `EciCurve` is specified, the Mander-Priestley-Park curve uses the derived $E_{ci}$ from the origin.

![](../../FE-Commands/media/8.2-5.svg)
**Fig. 8.2-5.** Mander-Priestley-Park concrete compressive envelope


##### Example

```
*Function, Type=MPPCEnv, Name=MPPCEnvTest1
 25., 23500.   #   fco, Ec, eco, ecu, fcc, esp

*Function, Type=MPPCEnv, Name=MPPCEnvTest2
 25., 23500., 0.002, 0.004, 40., 0.006, EciCurve    #   fco, Ec, eco, ecu, fcc, esp
```


## 8.11 *Function, Type=MPPCIE { #8110-function-typemppcie }

Define the inelastic strain of concrete based on the Mander, Priestley, and Park model.


```
*Function, Type=MPPCIE, Name=cover
  compressiveEnv, epeak
```

##### First data line
!!! note ""
	- __compressiveEnv:__ Compressive envelope function
	- __epeak:__ strain at peak concrete strength (optional, default 0.002). If `compressiveEnv` is `MPPCEnv`, `HognestadCEnv`, or `EC2CEnv`, the input is ignored and the value is computed from that function.

`MPPCIE` is a dimensionless strain function that computes inelastic strain from the referenced compressive envelope. Therefore `UnitSystem` is not allowed on the keyword line and is treated as an input error when specified.


Although this function defines the inelastic strain by the Mander-Priestley-Park model, it can be used with the arbitrary compressive envelope function

##### Example

```
*Function, Type=MPPCEnv, Name=concC
 25., 23500.

*Function, Type=MPPCIE, Name=concCI
 concC
```


## 8.12 *Function, Type=MaekawaTEnv { #8111-function-typemaekawatenv }

Maekawa concrete tensile envelope

```
*Function, Type=MaekawaTEnv, UnitSystem=unitSystem, Name=coverTension
  Ec, ft[, c]

*Function, Type=MaekawaTEnv, Name=coverTension
  KDS-2026-C<fck>|ACI318-2025-C<fck>|EC2-2004-C<fck>[, c][, ToDirectForm]
```

##### First data line
!!! note ""
	- __Ec:__ secant elastic modulus (required for direct numeric input)
	- __ft:__ tensile strength (required for direct numeric input)
	- __c:__ parameter for Maekawa model (optional, default 0.4)
	- __KDS-2026-C&lt;fck&gt;, ACI318-2025-C&lt;fck&gt;, or EC2-2004-C&lt;fck&gt;:__ Concrete DB item. It fills direct numeric `Ec` with the DB-derived secant modulus when keyword `UnitSystem` is omitted and a global UnitSystem is defined. It fills `ft` with $7.5\sqrt{f'_c}$ for ACI items and $f_{ctm}$ for KDS/EC2 items.
	- __ToDirectForm:__ Optional output option for DB item datalines. It must be the last token. When specified, saved/formatted output writes the resolved numeric dataline in the current global UnitSystem. If that unit system is the same as the global UnitSystem, no local `UnitSystem` is printed on the keyword line. If omitted, the DB item dataline is preserved.


Maekawa et al. (2002) proposed the following tension softening curve for both normal concrete and reinforced concrete considering tensile hardening, using the same equation:

$$
\sigma = f_t \left(\frac{\epsilon_{tu}} {\epsilon_t} \right)^c
$$

Here, $c$ is the factor that determines the shape of the curve. For normal concrete, it should be determined by the following equation based on fracture energy and the characteristic length of the element:

$$
\int \sigma_t d \epsilon_t = \int f_t \left(\frac{\epsilon_{tu}} {\epsilon_t} \right)^c d \epsilon_t = \frac {G_F}{l_r}
$$

In reinforced concrete, parameter analysis suggests a value of 0.4 for deformed bars and 0.2 for welded wire mesh. Figure 8.2-6 shows a representative result.



![](../../FE-Commands/media/8.2-6.png)
**Fig. 8.2-6.** Maekawa concrete tensile envelope


##### Example

```
*Function, Type=MPPCEnv, Name=concC
 25, 23500.

*Function, Type=MaekawaTEnv, Name=concT
 23500, 3

*Function, Type=EC2CEnv, Name=EC2C30C
 EC2-2004-C30

*Function, Type=MaekawaTEnv, Name=KDSC30T
 KDS-2026-C30
```


## 8.13 *Function, Type=ConcreteTime { #8112-function-typeconcretetime }

Concrete time-dependent function set

```
*Function, Type=ConcreteTime, Name=name
 User, Aging=fcAge, ftAge, EcAge, Creep=creepDuration, creepLoadAge, Shrinkage=shrinkage

*Function, Type=ConcreteTime, Name=name
 EC2-2004-C<fck>, RH, h0, ts, cementClass

*Function, Type=ConcreteTime, Name=name
 KDS-2026-C<fck>, RH, h0, ts, cementType, curingType

*Function, Type=ConcreteTime, Name=name
 ACI209-1992-C<fc>, RH, V/S, ts, cementType, curingType

*Function, Type=ConcreteTime, Name=name
 ACI209-1992-C<fc>, RH, V/S, ts, cementType, curingType, creepUltimateScale, shrinkageUltimateScale

*Function, Type=ConcreteTime, Name=name
 ACI209-1992-C<fc>, RH, V/S, ts, cementType, curingType, moistCuringDuration, slump, fineAggregatePercent, cementContent, airContent
```

##### First data line
!!! note ""
	- __User:__ Uses existing functions as the user-defined time-dependent function set. The named-group form accepts one or more of `Aging`, `Creep`, and `Shrinkage`; omitted groups use neutral defaults.
	- __Aging=fcAge, ftAge, EcAge:__ Function names for the compressive-strength, tensile-strength, and elastic-modulus age factors. The three functions must be specified together. They are evaluated with $x=t$. If omitted, the three age factors are `1`.
	- __Creep=creepDuration, creepLoadAge:__ Function names for the creep duration factor and creep loading-age factor. `creepDuration` is evaluated with $x=t-\tau$, and `creepLoadAge` is evaluated with $x=\tau$. The two functions must be specified together. If omitted, the creep contribution is `0`.
	- __Shrinkage=shrinkage:__ Function name for the free shrinkage strain. It is evaluated with $x=t$. For the User input function value, `+` means shrinkage and `-` means expansion; the sign is reversed when the value is used in the material. If omitted, the shrinkage contribution is `0`.
	- __EC2-2004-C&lt;fck&gt;:__ EC2-2004 concrete time-dependent function. `<fck>` is in MPa. `cementClass` is `S`, `N`, or `R`.
	- __KDS-2026-C&lt;fck&gt;:__ KDS-2026 concrete time-dependent function. `<fck>` is in MPa. `cementType` is `Type1`, `Type2`, `Type3`, or `Type5`; `curingType` is `Moist` or `Steam`.
	- __ACI209-1992-C&lt;fc&gt;:__ ACI 209R-92 concrete time-dependent function. `<fc>` is $f'_c$ in psi. `cementType` is `TypeI` or `TypeIII`; `curingType` is `Moist` or `Steam`.
	- __RH:__ Relative humidity in percent.
	- __h0:__ EC2/KDS notional member size in mm.
	- __V/S:__ ACI 209 volume-to-surface ratio in inch. It is used directly in the ACI 209 correction equations.
	- __ts:__ Concrete age, in days, at the beginning of drying shrinkage.
	- __creepUltimateScale, shrinkageUltimateScale:__ Optional ACI 209 additional scale factors. When these two tokens are omitted, both factors are `1.0`.
	- __moistCuringDuration, slump, fineAggregatePercent, cementContent, airContent:__ Detailed ACI 209 correction parameters. `moistCuringDuration` is in days, `slump` is in inch, `fineAggregatePercent` and `airContent` are in percent, and `cementContent` is in $\mathrm{lb/yd^3}$. `slump` and `cementContent` use fixed units and are not converted from the global unit system.

`ConcreteTime` stores the six function series and evaluates EC2/KDS/ACI formulas according to the [concrete DB common rules](#common-rules-for-concrete-db) and [standard-specific concrete DB descriptions](#concrete-db-overview) above. It also provides an internal default first retardation time for material-side Kelvin-chain fitting. Built-in EC2/KDS `ConcreteTime` functions provide `1` day, while built-in ACI 209 and `User` `ConcreteTime` functions provide `5` days. If a different first retardation time is needed, specify `lambda1` in the material `LongTerm, Concrete` dataline that uses this function.

In both standard EC2/KDS/ACI forms and the `User` form, the time variables $t$, $\tau$, $t-\tau$, and $t_s$ are evaluated in days, regardless of the time unit specified by `*Environment, Type=UnitSystem`. A Function referenced by the `User` form must not define keyword-line `UnitSystem=...`. This section lists only the input syntax and examples.

##### Example

```
*Function, Type=MultiLinear, Name=fcAge
 0, 0
 28, 1
 365, 1.15

*Function, Type=MultiLinear, Name=ftAge
 0, 0
 28, 1
 365, 1.1

*Function, Type=MultiLinear, Name=EcAge
 0, 0
 28, 1
 365, 1.05

*Function, Type=MultiLinear, Name=creepDuration
 0, 0
 30, 0.4
 365, 1

*Function, Type=MultiLinear, Name=creepLoadAge
 1, 8.0e-5
 28, 3.3e-5
 365, 2.0e-5

*Function, Type=MultiLinear, Name=shrinkage
 0, 0
 7, 0
 365, 450e-6

*Function, Type=ConcreteTime, Name=timeUser
 User, Aging=fcAge, ftAge, EcAge, Creep=creepDuration, creepLoadAge, Shrinkage=shrinkage

*Function, Type=ConcreteTime, Name=timeEC2
 EC2-2004-C30, 70, 200, 7, N

*Function, Type=ConcreteTime, Name=timeKDS
 KDS-2026-C30, 70, 200, 7, Type1, Moist

*Function, Type=ConcreteTime, Name=timeACI
 ACI209-1992-C4000, 70, 4, 7, TypeI, Moist, 1.0, 1.0
```
