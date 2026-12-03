# TM-A.1 Appendix 1. Viscoelasticity Model



## 1.1 Overview

Concrete exhibits both plasticity and viscoelasticity and is widely used in reinforced concrete structures. This appendix describes UConcrete, a uniaxial concrete material model for layered beam elements. Its plastic response specializes the concrete damage plasticity model referenced in Chapter 18. UConcrete also accounts for time-dependent effects such as creep and drying shrinkage.

## 1.2 Mathematical Background

### 1.2.1 Rheological models

Rheological representations of viscoelastic or viscoplastic materials use springs, dashpots and friction elements for elasticity, viscosity and plasticity, respectively. Their properties are

- Spring: deforms immediately under applied load. Load and deformation are linearly related ($\sigma = E\varepsilon$).

- Dashpot: transmits an applied load without an instantaneous deformation jump. Deformation develops over time, with load proportional to deformation rate ($\sigma(t) = \eta\overset{˙}{\varepsilon}(t)$).

- Friction element: deforms only when the applied load exceeds a threshold.

The following solutions illustrate Kelvin–Voigt and Maxwell viscoelastic materials.

#### (1) Kelvin and Maxwell models

The Kelvin–Voigt (Kelvin) model represents creep deformation developing under sustained stress. It consists of a spring and dashpot in parallel (<strong class="tm-ref">Figure A.1.1</strong>). Its differential equation is

$$
\sigma(t) = E\varepsilon(t) + \eta\dot{\varepsilon}(t)\ \ \ \ or\ \ \ \ \varepsilon(t) + \lambda\dot{\varepsilon}(t) = \frac{1}{E}\sigma(t)
\tag{1.1}
$$

Here $\lambda = \eta/E$ is the retardation time. For $\sigma_{0}$ applied at $t = 0$ and then held constant ($\sigma(t) = \sigma_{0}$), solve

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon(t) + \lambda\dot{\varepsilon}(t) = \frac{1}{E}\sigma_{0}&#92;)</span> with <span class="math notranslate nohighlight">&#92;(\varepsilon(t = 0) = 0&#92;)</span></td>
<td>(1.2)</td>
</tr>
</table>

Using the solution in the remark below gives the strain under constant stress:

![](../../Theory/media/TM-A.1/image001.png)

**Figure A.1.1** Creep deformation behavior of a Kelvin–Voigt material under constant stress

$$
\varepsilon(t) = \frac{\sigma_{0}}{E}(1 - e^{- t/\lambda}) = \varepsilon_{\infty}(1 - e^{- t/\lambda})
\tag{1.3}
$$

Under sustained stress, the Kelvin dashpot initially transmits the load without an instantaneous strain jump. Strain subsequently grows exponentially toward the strain of the spring alone. The model thus describes delayed creep. If strain is held constant, $\overset{˙}{\varepsilon}(t) = 0$ at $\varepsilon(t) = \varepsilon_{0}$ and stress remains constant ($\sigma(t) = E\varepsilon_{0}$). The simple Kelvin model therefore does not represent stress relaxation under constant strain.

Remark.

<table>
<tr>
<td>1. The solution of <span class="math notranslate nohighlight">&#92;(y(t) + a\overset{˙}{y}(t) = b&#92;)</span> with <span class="math notranslate nohighlight">&#92;(y(t = 0) = y_{0}&#92;)</span> is<br><span class="math notranslate nohighlight">&#92;(y(t) = y_{0}e^{- t/a} + b(1 - e^{- t/a})&#92;)</span></td>
</tr>
</table>

The Maxwell model connects a spring and dashpot in series (<strong class="tm-ref">Figure A.1.2</strong>). Its governing equation is

$$
\dot{\varepsilon}(t) = \frac{\sigma(t)}{\eta} + \frac{\dot{\sigma}(t)}{E}\ \ \ \ or\ \ \ \ \frac{\sigma(t)}{\widehat{\lambda}} + \dot{\sigma}(t) = E\dot{\varepsilon}(t)
\tag{1.4}
$$

Here $\widehat{\lambda} = \eta/E$ is the relaxation time. Applying $\sigma_{0}$ at $t = 0$ produces initial strain $\varepsilon_{0} = \sigma_{0}/E$. If that strain is held constant ($\varepsilon(t) = \varepsilon_{0} = \sigma_{0}/E$), solve

$$
\frac{\sigma(t)}{\widehat{\lambda}} + \dot{\sigma}(t) = 0\ \ with\ \sigma(t = 0) = \sigma_{0}
\tag{1.5}
$$

The solution in the remark gives the stress under constant strain:

![](../../Theory/media/TM-A.1/image002.png)

**Figure A.1.2** Stress relaxation behavior of a Maxwell material under constant strain

$$
\sigma(t) = \sigma_{0}e^{- t/\widehat{\lambda}}
\tag{1.6}
$$

Only the spring deforms instantaneously. With the initial strain held constant, stress dissipates toward zero. The series connection gives the following strains of the individual components.

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{E}(t) = \sigma(t)/E = (\sigma_{0}/E)e^{- t/\widehat{\lambda}} = \varepsilon_{0}e^{- t/\widehat{\lambda}}&#92;)</span></td>
<td>(1.7)</td>
</tr>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{D}(t) = \varepsilon(t) - \varepsilon_{E}(t) = \varepsilon_{0}(1 - e^{- t/\widehat{\lambda}})&#92;)</span></td>
<td>(1.8)</td>
</tr>
</table>

The Maxwell model thus represents stress relaxation.

If initial stress $\sigma_{0}$ is applied and maintained ($\sigma(t) = \sigma_{0}$, $\varepsilon(t = 0) = \varepsilon_{0}$), viscous deformation increases linearly. The Maxwell model therefore represents linear creep under sustained load.

$$
\varepsilon(t) = \varepsilon_{E}(t) + \varepsilon_{D}(t) = \frac{\sigma_{0}}{E} + \frac{\sigma_{0}}{\eta}t
\tag{1.9}
$$

![](../../Theory/media/TM-A.1/image003.png)

**Figure A.1.3** Creep deformation behavior of a Maxwell material under constant stress

#### (2) Generalized Kelvin and Maxwell models

Viscoelastic models separate total strain into instantaneous elastic and creep strains. Generalized spring–dashpot arrangements such as those in <strong class="tm-ref">Figure A.1.4</strong> can fit creep test curves of various shapes. Both model families describe creep and relaxation and can be transformed into one another. The generalized Kelvin model directly gives a closed-form strain under sustained stress, while the generalized Maxwell model directly gives a closed-form stress under sustained strain.

![](../../Theory/media/TM-A.1/image004.png)

**Figure A.1.4** Generalized viscoelasticity model

#### (3) Analytical solution of the generalized Kelvin model

For the simple Kelvin chain with only $E_{0}$, $E_{1}$ and $\eta_{1}$ (<strong class="tm-ref">Figure A.1.5</strong>), the following equations hold.

$$
\sigma(t) = E_{0}\varepsilon^{e}(t) = E_{1}\varepsilon^{c} + \eta{\dot{\varepsilon}}^{c}\ and\ \ \varepsilon(t) = \varepsilon^{e}(t) + \varepsilon^{c}(t)
\tag{1.10}
$$

The second equation decomposes total strain into instantaneous elastic and creep strains. Combining the equations gives

$$
\lbrack\frac{1}{E_{0}} + \frac{1}{E_{1}}\rbrack\sigma(t) + \frac{\lambda_{1}}{E_{0}}\dot{\sigma}(t) = \varepsilon(t) + \lambda_{1}\dot{\varepsilon}(t)
\tag{1.11}
$$

where $\lambda_{1} = \eta_{1}/E_{1}$. If stress $\sigma_{0}$ is applied at $t = 0$ and held constant ($\sigma(t) = \sigma_{0}$), the solution is

$$
\varepsilon(t) = \varepsilon^{e}(t) + \varepsilon^{c}(t) = \frac{\sigma_{0}}{E_{0}} + \frac{\sigma_{0}}{E_{1}}\lbrack 1 - e^{- t/\lambda_{1}}\rbrack
\tag{1.12}
$$

Conversely, for constant initial strain $\varepsilon(t) = \varepsilon_{0}$ the solution is

$$
\sigma(t) = \sigma_{\infty} - (\sigma_{\infty} - \sigma_{0})e^{- t/\lambda^{*}}
\tag{1.13}
$$

where

<table>
<tr>
<td></td>
<td><table>
<tr>
<td><span class="math notranslate nohighlight">&#92;(\sigma_{0} = E_{0}\varepsilon_{0}&#92;)</span> ,</td>
<td><span class="math notranslate nohighlight">&#92;(\sigma_{\infty} = \frac{E_{0}E_{1}}{E_{0} + E_{1}}\varepsilon_{0}&#92;)</span> ,</td>
<td><span class="math notranslate nohighlight">&#92;(\lambda^{*} = \frac{\eta_{1}}{E_{0} + E_{1}}&#92;)</span></td>
</tr>
</table></td>
<td>(1.14)</td>
</tr>
</table>

Here $\sigma_{\infty}$ is the stress for the series springs with the dashpot disregarded. The Kelvin chain thus represents both creep and relaxation.

![](../../Theory/media/TM-A.1/image005.png)

**Figure A.1.5** Behavior of a simple Kelvin chain under constant stress and strain

For the generalized Kelvin model of <strong class="tm-ref">Figure A.1.4</strong>, the analytical strain under sustained stress is

$$
\varepsilon(t) = \varepsilon^{e}(t) + \varepsilon^{c}(t) = \frac{\sigma_{0}}{E_{0}} + \sum_{\alpha = 1}^{n}{\frac{\sigma_{0}}{E_{\alpha}}\lbrack 1 - e^{- t/\lambda_{\alpha}}\rbrack}
\tag{1.15}
$$

The constant-strain stress history does not follow directly from the closed form in equation (11). The initial stress is $\sigma_{0} = E_{0}\varepsilon_{0}$. The final stress $\sigma_{\infty}$ is the series-spring solution with the dashpots disregarded, and the relaxation curve connects the two.

#### (4) Analytical solution of the generalized Maxwell model

For the simple Maxwell chain with only $E_{\infty}$, $E_{1}$ and $\eta_{1}$ (<strong class="tm-ref">Figure A.1.6</strong>), the following equations hold.

$$
\dot{\varepsilon}(t) = \frac{{\dot{\sigma}}^{\infty}(t)}{E_{\infty}} = \frac{{\dot{\sigma}}^{r}(t)}{E_{1}} + \frac{\sigma^{r}(t)}{\eta_{1}}\ and\ \ \sigma(t) = \sigma^{\infty}(t) + \sigma^{r}(t)
\tag{1.16}
$$

Under constant strain ($\varepsilon(t) = \varepsilon_{0}$), the solution is

$$
\sigma(t) = \sigma^{\infty}(t) + \sigma^{r}(t) = E_{\infty}\varepsilon_{0} + E_{1}\varepsilon_{0}e^{- t/{\widehat{\lambda}}_{1}}
\tag{1.17}
$$

Under constant stress ($\sigma(t) = \sigma_{0}$), it becomes

$$
\varepsilon(t) = \varepsilon_{\infty} + (\varepsilon_{0} - \varepsilon_{\infty})e^{- t/{\widehat{\lambda}}^{*}}
\tag{1.18}
$$

where

<table>
<tr>
<td></td>
<td><table>
<tr>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{0} = \frac{\sigma_{0}}{E_{\infty} + E_{1}},&#92;)</span></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{\infty} = \frac{\sigma_{0}}{E_{\infty}},&#92;)</span></td>
<td><span class="math notranslate nohighlight">&#92;({\widehat{\lambda}}^{*} = \frac{E_{\infty} + E_{1}}{E_{\infty}E_{1}}\eta_{1}&#92;)</span></td>
</tr>
</table></td>
<td>(1.19)</td>
</tr>
</table>

The Maxwell chain therefore represents both creep and relaxation.

![](../../Theory/media/TM-A.1/image006.png)

**Figure A.1.6** Behavior of a simple Maxwell chain under constant stress and strain

The generalized Maxwell model in <strong class="tm-ref">Figure A.1.4</strong> gives the following analytical solution for constant strain.

$$
\sigma(t) = \sigma^{\infty}(t) + \sigma^{r}(t) = E_{\infty}\varepsilon_{0} + \varepsilon_{0}\sum_{\alpha = 1}^{n}{E_{\alpha}e^{- t/{\widehat{\lambda}}_{\alpha}}}
\tag{1.20}
$$

The constant-stress strain history is not obtained directly from this expression. The initial strain follows from the parallel springs and the final strain is $\varepsilon_{\infty} = \sigma_{0}/E_{\infty}$.

#### (5) Creep and relaxation functions

Viscoelasticity can be represented by creep or relaxation functions. A stress increment $\Delta\sigma$ applied at time $\tau$ contributes the following strain change at time t.

$$
\Delta\varepsilon(t) = J(t,\tau)\Delta\sigma
\tag{1.21}
$$

The creep function $J(t,\tau)$ is the strain at t due to unit stress applied at $\tau$. For stresses applied at several times, superpose their contributions.

$$
\varepsilon(t) = J\left( t,\tau_{1} \right)\Delta\sigma_{1} + J\left( t,\tau_{2} \right)\Delta\sigma_{2} + \ldots + J\left( t,\tau_{n} \right)\Delta\sigma_{n} = \sum_{i = 1}^{n}{J\left( t,\tau_{i} \right)\Delta\sigma_{i}}
\tag{1.22}
$$

Continuous loading gives the integral form

$$
\varepsilon(t) = \int_{0}^{t}{J(t,\tau)d\sigma(\tau)}
\tag{1.23}
$$

Likewise, the relaxation function $E(t,\tau)$ is the stress at t due to unit strain imposed at time $\tau$.

$$
\sigma(t) = \int_{0}^{t}{E(t,\tau)d\varepsilon(\tau)}
\tag{1.24}
$$

Measure the creep function in a constant-stress test by recording strain, and the relaxation function in a constant-strain test by recording stress.

Evaluating the integrals in (1.23) and (1.24) requires the entire stress or strain history, hence the description of viscoelastic materials as materials with memory. For example, after loading at $t_{1},\ t_{2},\ldots,t_{n}$ the creep strain at $t_{n}$ is

$\varepsilon(t_{n}) = \sum_{i = 1}^{n}{J\left( t_{n},t_{i} \right)\Delta\sigma_{i}}$

At the next instant $t_{n + 1}$,

$\varepsilon\left( t_{n + 1} \right) = \sum_{i = 1}^{n}{J\left( t_{n + 1},t_{i} \right)\Delta\sigma_{i}} + J\left( t_{n + 1},t_{n + 1} \right)\Delta\sigma_{n + 1}$

so taking the difference between the two expressions gives

$$
\varepsilon\left( t_{n + 1} \right) = \varepsilon\left( t_{n} \right) + \sum_{i = 1}^{n}{\left\lbrack J\left( t_{n + 1},t_{i} \right) - J\left( t_{n},t_{i} \right) \right\rbrack\Delta\sigma_{i}} + J\left( t_{n + 1},t_{n + 1} \right)\Delta\sigma_{n + 1}
\tag{1.25}
$$

The middle term on the right shows that calculating $\varepsilon\left( t_{n + 1} \right)$ needs the earlier stress history $\Delta\sigma_{i}$ as well as the previous response $\varepsilon\left( t_{n} \right)$ and subsequent effects. Numerical integration can avoid storing the full history by assuming a series based on the analytical generalized Kelvin or Maxwell solutions. For example, a Dirichlet (Prony) series for creep is

$$
J(t,\tau) = \frac{1}{E_{0}(\tau)} + \sum_{\alpha = 1}^{n}{\frac{1}{E_{\alpha}(\tau)}\lbrack 1 - e^{- (t - \tau)/\lambda_{\alpha}}\rbrack}
\tag{1.26}
$$

This expression follows from the generalized Kelvin model under constant load. Representing the creep function by a Dirichlet series thus has the physical interpretation of a Kelvin model. Dependence such as $E_{\alpha}(\tau)$ on age at loading $\tau$ accounts for aging. Fit the material constants $E_{\alpha}$, $\lambda_{\alpha}$ and $n$ to creep tests. For relaxation, use the constant-strain Maxwell solution in the form

$$
E(t,\tau) = E_{0}(\tau) + \sum_{\alpha = 1}^{n}{E_{\alpha}(\tau)e^{- (t - \tau)/{\widehat{\lambda}}_{\alpha}}}
\tag{1.27}
$$

For the Maxwell model fit $E_{\alpha}$, ${\widehat{\lambda}}_{\alpha}$ and $n$ to relaxation tests.

### 1.2.2 Numerical integration

#### (1) Numerical integration of the creep function

The constitutive law expressed through the creep function is

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon(t) = \int_{0}^{t}{J(t,\tau)d\sigma(\tau)} = \int_{0}^{t}{J(t,\tau)\frac{d\sigma}{d\tau}d\tau}&#92;)</span><br><span class="math notranslate nohighlight">&#92;(\ \ \ \ \ \ \ \ \  = \int_{0}^{t}{(\frac{1}{E_{0}(\tau)} + C(t,\tau))\frac{d\sigma}{d\tau}d\tau} = \varepsilon^{e}(t) + \varepsilon^{c}(t)&#92;)</span></td>
<td>(1.28)</td>
</tr>
</table>

Here total strain $\varepsilon$ is the sum of elastic strain $\varepsilon^{e}(t)$ and creep strain $\varepsilon^{c}(t)$. The creep function is $J(t,\tau)$ and the specific creep function is $C(t,\tau)$.

Discretizing time gives the following viscoelastic strains at $t = t_{n}$ and $t = t_{n + 1}$.

$$
\varepsilon_{n} = \int_{0}^{t_{n}}{J\left( t_{n},\tau \right)\dot{\sigma}d\tau},\ \ \varepsilon_{n + 1} = \int_{0}^{t_{n + 1}}{J(t_{n + 1},\tau)\dot{\sigma}d\tau}
\tag{1.29}
$$

The strain at $t_{n + 1}$ can therefore be written as

$$
\varepsilon_{n + 1} = \varepsilon_{n} + \int_{0}^{t_{n}}{\left\lbrack J(t_{n + 1},\tau) - J(t_{n},\tau) \right\rbrack\dot{\sigma}d\tau} + \int_{t_{n}}^{t_{n + 1}}{J(t_{n + 1},\tau)\dot{\sigma}d\tau}
\tag{1.30}
$$

Using the generalized midpoint rule ($t_{n + \theta} = (1 - \theta)t_{n} + \theta\, t_{n + 1}$, $\theta \in \lbrack 0,1\rbrack$), write the last term of (1.30) as

$$
\int_{t_{n}}^{t_{n + 1}}{J(t_{n + 1},\tau)\dot{\sigma}d\tau} = \frac{\sigma_{n + 1} - \sigma_{n}}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{J(t_{n + 1},t_{n + \theta})d\tau} \equiv \frac{\sigma_{n + 1} - \sigma_{n}}{{\widetilde{E}}_{n + \theta}}
\tag{1.31}
$$

Here $\Delta t = t_{n + 1} - t_{n}$. Thus (1.30) gives the following discrete viscoelastic constitutive equation.

$$
\varepsilon_{n + 1} = \varepsilon_{n} + {\widetilde{\varepsilon}}_{n + 1}^{c} + \frac{\sigma_{n + 1} - \sigma_{n}}{{\widetilde{E}}_{n + \theta}}
\tag{1.32}
$$

where

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\frac{1}{{\widetilde{E}}_{n + \theta}} = \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{J\left( t_{n + 1},\tau \right)d\tau}&#92;)</span></td>
<td>(1.33)</td>
</tr>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;({\widetilde{\varepsilon}}_{n + 1}^{c} = \int_{0}^{t_{n}}{\left\lbrack J(t_{n + 1},\tau) - J(t_{n},\tau) \right\rbrack\dot{\sigma}d\tau}&#92;)</span></td>
<td>(1.34)</td>
</tr>
</table>

Here ${\widetilde{E}}_{n + \theta}$ is the effective elastic modulus and ${\widetilde{\varepsilon}}_{n + 1}^{c}$ the effective incremental creep strain.

For a Kelvin chain representation of creep function $J(t,\tau)$, the effective elastic modulus is

$$
\frac{1}{{\widetilde{E}}_{n + \theta}} = \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{J(t_{n + 1},\tau)d\tau} = \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{\sum_{\alpha = 0}^{n}{\frac{1}{E_{\alpha}(\tau)}\left\lbrack 1 - e^{- (t_{n + 1} - \tau)/\lambda_{\alpha}} \right\rbrack}d\tau}
\tag{1.35}
$$

Here $\lambda_{0} = 0$. Evaluate the integral in (1.35) by the generalized midpoint rule for all terms, or use $E_{\alpha}(t_{n + \theta})$ for $E_{\alpha}(\tau)$ and integrate the remaining terms analytically.

for full generalized mid-point rule

$$
\frac{1}{{\widetilde{E}}_{n + \theta}} = \sum_{\alpha = 0}^{n}{\frac{1}{E_{\alpha}(t_{n + \theta})}\left\lbrack 1 - e^{- (t_{n + 1} - t_{n + \theta})/\lambda_{\alpha}} \right\rbrack}
\tag{1.36}
$$

for partial generalized mid-point rule

$$
\frac{1}{{\widetilde{E}}_{n + \theta}} = \sum_{\alpha = 0}^{n}{\frac{1}{E_{\alpha}(t_{n + \theta})}\left\lbrack 1 - \frac{\lambda_{\alpha}}{\Delta t}(1 - e^{- \Delta t/\lambda_{\alpha}}) \right\rbrack}
\tag{1.37}
$$

For the Kelvin chain the effective creep strain ${\widetilde{\varepsilon}}_{n + 1}^{c}$ is

${\widetilde{\varepsilon}}_{n + 1}^{c} = \int_{0}^{t_{n}}{\left\lbrack J(t_{n + 1},\tau) - J(t_{n},\tau) \right\rbrack\dot{\sigma}d\tau} = \int_{0}^{t_{n}}{\sum_{\alpha = 0}^{n}{\frac{1}{E_{\alpha}(\tau)}(1 - e^{- \Delta t/\lambda_{\alpha}})e^{- (t_{n} - \tau)/\lambda_{\alpha}}}\dot{\sigma}d\tau}$

Hence

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;({\widetilde{\varepsilon}}_{n + 1}^{c} = \sum_{\alpha = 0}^{n}{(1 - e^{- \Delta t/\lambda_{\alpha}})}{\widetilde{\varepsilon}}_{n + 1}^{\alpha}&#92;)</span><br><span class="math notranslate nohighlight">&#92;(where,\ \ \ {\widetilde{\varepsilon}}_{n + 1}^{\alpha} = \int_{0}^{t_{n}}{\frac{1}{E_{\alpha}(\tau)}e^{- (t_{n} - \tau)/\lambda_{\alpha}}\dot{\sigma}d\tau}&#92;)</span></td>
<td>(1.38)</td>
</tr>
</table>

The quantities ${\widetilde{\varepsilon}}_{n + 1}^{\alpha}$ ($\alpha = 1,...,m$) can be obtained recursively:

${\widetilde{\varepsilon}}_{n + 1}^{\alpha} = \int_{0}^{t_{n - 1}}{\frac{1}{E_{\alpha}(\tau)}e^{- (t_{n} - \tau)/\lambda_{\alpha}}\dot{\sigma}d\tau} + \int_{t_{n - 1}}^{t_{n}}{\frac{1}{E_{\alpha}(\tau)}e^{- (t_{n} - \tau)/\lambda_{\alpha}}\dot{\sigma}d\tau}$

The resulting recurrence depends on the integration method as follows.

for full generalized mid-point rule

$$
{\widetilde{\varepsilon}}_{n + 1}^{\alpha} = e^{- \Delta t/\lambda_{\alpha}}{\widetilde{\varepsilon}}_{n}^{\alpha} + \frac{\Delta\sigma}{E_{\alpha}(t_{n - 1 + \theta})}e^{- (t_{n} - t_{n - 1 + \theta})/\lambda_{\alpha}}
\tag{1.39}
$$

for partial generalized mid-point rule

$$
{\widetilde{\varepsilon}}_{n + 1}^{\alpha} = e^{- \Delta t/\lambda_{\alpha}}{\widetilde{\varepsilon}}_{n}^{\alpha} + \frac{\lambda_{\alpha}\Delta\sigma}{E_{\alpha}(t_{n - 1 + \theta})\Delta t}(1 - e^{- \Delta t/\lambda_{\alpha}})
\tag{1.40}
$$

To compute ${\widetilde{\varepsilon}}_{n + 1}^{\alpha}$ at step $t_{n + 1}$, use the expression for the preceding step $t_{n}$ ($\Delta t = t_{n} - t_{n - 1}$, $\Delta\sigma = \sigma_{n} - \sigma_{n - 1}$). The quantities ${\widetilde{\varepsilon}}_{n + 1}^{\alpha}$ ($\alpha = 1,...,n$) are material state variables initialized to zero (${\widetilde{\varepsilon}}_{1}^{\alpha} = 0$).

#### (2) Coupling with the mechanical material model

With the generalized midpoint rule above, creep and elastic strains do not decouple. Computing creep strain $\varepsilon_{n + 1}^{c}$ at step $t_{n + 1}$ requires the still-unknown $\sigma_{n + 1}$. This is straightforward for an elastic model but harder to extend to inelastic materials. Backward Euler avoids this difficulty and allows reuse of existing inelastic material algorithms.

With backward Euler ($\theta = 1$), the effective elastic modulus ${\widetilde{E}}_{n + \theta}$ and effective incremental creep strain ${\widetilde{\varepsilon}}_{n + 1}^{c}$ of (1.33) and (1.34) become the elastic modulus $E_{0}(t_{n + 1})$ and creep increment $\Delta\varepsilon_{n + 1}^{c} = \varepsilon_{n + 1}^{c} - \varepsilon_{n}^{c}$ at step $n + 1$. The derivation is

$\frac{1}{{\widetilde{E}}_{n + \theta}} = \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{J\left( t_{n + 1},\tau \right)d\tau} = \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{\frac{1}{E_{0}(\tau)}d\tau} + \frac{1}{\Delta t}\int_{t_{n}}^{t_{n + 1}}{C\left( t_{n + 1},\tau \right)d\tau} \approx \frac{1}{E_{0}(t_{n + 1})}$

${\widetilde{\varepsilon}}_{n + 1}^{c} = \int_{0}^{t_{n}}{\left\lbrack J\left( t_{n + 1},\tau \right) - J\left( t_{n},\tau \right) \right\rbrack\dot{\sigma}d\tau} = \int_{0}^{t_{n}}{\left\lbrack C\left( t_{n + 1},\tau \right) - C\left( t_{n},\tau \right) \right\rbrack\dot{\sigma}d\tau} = \varepsilon_{n + 1}^{c} - \varepsilon_{n}^{c} - \int_{t_{n}}^{t_{n + 1}}{C(t_{n + 1},\tau)\dot{\sigma}d\tau} \approx \varepsilon_{n + 1}^{c} - \varepsilon_{n}^{c}$

The last step uses backward Euler and $C(t_{n + 1},t_{n + 1}) = 0$. Equation (1.32) thus becomes

$\varepsilon_{n + 1} = \varepsilon_{n} + \varepsilon_{n + 1}^{c} - \varepsilon_{n}^{c} + \frac{\sigma_{n + 1} - \sigma_{n}}{E_{0}(t_{n + 1})}$

Equivalently,

$$
\sigma_{n + 1} = \sigma_{n} + E_{0}\left( t_{n + 1} \right)\left( \varepsilon_{n + 1} - \varepsilon_{n} - \Delta\varepsilon_{n + 1}^{c} \right)
\tag{1.41}
$$

The quantity can be calculated from the incremental creep strain.

$$
\Delta\varepsilon_{n + 1}^{c} = \varepsilon_{n + 1}^{c} - \varepsilon_{n}^{c} = \int_{0}^{t_{n}}{\left\lbrack C(t_{n + 1},\tau) - C(t_{n},\tau) \right\rbrack\dot{\sigma}d\tau}
\tag{1.42}
$$

Equation (1.41) differs from the usual elastic relationship $\sigma_{n + 1} = E_{0}\varepsilon_{n + 1}$ because aging changes the modulus. <strong class="tm-ref">Figure A.1.7</strong> illustrates (1.41) under changing stress.

![](../../Theory/media/TM-A.1/image007.png)

**Figure A.1.7** Aging effect of elastic materials

The elastic strain $\varepsilon^{e}$ in (1.41) accumulates elastic strain increments at their respective ages. Introducing an elastic strain based on the current stress, satisfying a relation of the form $\sigma = E\varepsilon^{e}$, recasts (1.41) as

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\sigma_{n + 1} = E_{0}(t_{n + 1})\varepsilon_{n + 1}^{me}&#92;)</span></td>
<td>(1.43)</td>
</tr>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{n + 1}^{me} = \varepsilon_{n + 1}^{e} - \varepsilon_{n + 1}^{a} = \varepsilon_{n + 1} - \varepsilon_{n + 1}^{c} - \varepsilon_{n + 1}^{a}&#92;)</span></td>
<td>(1.44)</td>
</tr>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\varepsilon_{n + 1}^{a} = \varepsilon_{n}^{e} - \frac{\sigma_{n}}{E_{0}(t_{n + 1})} = \varepsilon_{n}^{a} + \frac{\sigma_{n}}{E_{0}(t_{n})} - \frac{\sigma_{n}}{E_{0}(t_{n + 1})}&#92;)</span></td>
<td>(1.45)</td>
</tr>
</table>

Mechanical elastic strain $\varepsilon^{me}$ satisfies $\sigma = E\varepsilon^{e}$, unlike accumulated elastic strain $\varepsilon^{e}$. The aging strain $\varepsilon^{a}$ introduced by this definition represents permanent deformation associated with the age-dependent change of elastic modulus.

<strong class="tm-ref">Figure A.1.8</strong> illustrates the rheological model including plasticity. With backward Euler, mechanical elastic strain and aging strain give the following decomposition of total strain.

![](../../Theory/media/TM-A.1/image008.png)

**Figure A.1.8** Rheology of elasto-plastic material with viscosity

$$
\varepsilon_{n + 1} = \varepsilon_{n + 1}^{me} + \varepsilon_{n + 1}^{p} + \varepsilon_{n + 1}^{c} + \varepsilon_{n + 1}^{a}
\tag{1.46}
$$

Compute creep strain $\varepsilon_{n + 1}^{c}$ from the stress history through step $t_{n}$ using (1.42), and $\varepsilon_{n + 1}^{a}$ from (1.45). The quantity $\varepsilon_{n + 1}^{me}$ must always satisfy $\sigma_{n + 1} = E_{n + 1}\varepsilon_{n + 1}^{me}$. <strong class="tm-ref">Figure A.1.9</strong> illustrates aging in a nonlinear material.

![](../../Theory/media/TM-A.1/image009.png)

**Figure A.1.9** Aging effect of nonlinear materials

<div class="tm-algorithm">
<p>Given <span class="math notranslate nohighlight">&#92;(\varepsilon_{n + 1}&#92;)</span>, <span class="math notranslate nohighlight">&#92;(\Delta t&#92;)</span></p>
<ol class="tm-steps">
<li>1. Preprocessing<ol class="tm-steps"><li>1.1 Compute <span class="math notranslate nohighlight">&#92;(E_{0}(t_{n + 1})&#92;)</span>, <span class="math notranslate nohighlight">&#92;(\varepsilon_{n + 1}^{a} = \varepsilon_{n}^{a} + \sigma_{n}/E_{n} - \sigma_{n}/E_{n + 1}&#92;)</span></li><li>1.2 Compute <span class="math notranslate nohighlight">&#92;({\widetilde{\varepsilon}}_{n + 1}^{m} = \varepsilon_{n + 1} - {\widetilde{\varepsilon}}_{n + 1}^{nm} = \varepsilon_{n + 1} - (\varepsilon_{n + 1}^{a} + {\widetilde{\varepsilon}}_{n + 1}^{c})&#92;)</span></li></ol></li>
<li>2. Mechanical update<ol class="tm-steps"><li>Compute <span class="math notranslate nohighlight">&#92;(\sigma_{n + 1}&#92;)</span>, <span class="math notranslate nohighlight">&#92;(C_{n + 1}&#92;)</span> for given <span class="math notranslate nohighlight">&#92;({\widetilde{\varepsilon}}_{n + 1}^{m}&#92;)</span> and <span class="math notranslate nohighlight">&#92;(E(t_{n + \theta})&#92;)</span></li></ol></li>
<li>3. Compute <span class="math notranslate nohighlight">&#92;({\widetilde{\varepsilon}}^{\alpha}&#92;)</span> for next increment (only for converged state)</li>
<li>4. Postprocessing (only for printing ... not necessary)<div class="math notranslate nohighlight">&#92;[\varepsilon_{n + 1}^{c} = {\widetilde{\varepsilon}}_{n + 1}^{c} + \varepsilon_{n}^{c} + \int_{t_{n}}^{t_{n + 1}}{C(t_{n + 1},\tau)\dot{\sigma}d\tau}&#92;]</div><div class="math notranslate nohighlight">&#92;[\varepsilon_{n + 1}^{e} = \varepsilon_{n + 1} - \varepsilon_{n + 1}^{c} - \varepsilon_{n + 1}^{p}&#92;]</div></li>
</ol>
</div>

**Figure A.1.10** Viscoelastic material update procedure using existing mechanical model

## 1.3 Multiaxial viscoelastic formulation

The preceding Kelvin and Maxwell models and integration rules focused on uniaxial stress paths. Solid, shell, plane-strain and axisymmetric elements require a tensor description of the same time-dependent response.

### 1.3.1 Strain decomposition and stress recovery

Separate total strain into mechanical strain and long-term nonmechanical components. Subtract creep, shrinkage and thermal strain as initial strains in stress recovery. The aging term corrects the instantaneous elastic strain relation for the age-dependent modulus.

$\varepsilon_{ij} = \varepsilon_{ij}^{m} + \varepsilon_{ij}^{cr} + \varepsilon_{ij}^{sh} + \varepsilon_{ij}^{ag} + \varepsilon_{ij}^{th}$

$\sigma_{ij}(t) = D_{ijkl}\left( E(t),\nu \right)\left( \varepsilon_{kl} - \varepsilon_{kl}^{cr} - \varepsilon_{kl}^{sh} - \varepsilon_{kl}^{ag} - \varepsilon_{kl}^{th} \right)$

At the current age, set the modulus as follows.

$E(t) = a_{E}(t)E_{28}$

Here $\nu$ is the Poisson ratio specified on the IsoElasticity data line. Use the isotropic compliance ${\bar{\mathbf{S}}}_{\nu}$ normalized by $E = 1$, with no separate creep Poisson ratio input.

### 1.3.2 General isotropic multiaxial creep

The general isotropic linear viscoelastic formulation splits stress and strain into deviatoric and volumetric components. Deviatoric stress drives distortional creep and mean or hydrostatic stress drives volumetric creep.

$\sigma_{ij} = s_{ij} + \sigma_{m}\delta_{ij},\quad\quad\sigma_{m} = \frac{1}{3}\sigma_{kk}$

$e_{ij}^{cr}(t) = \int_{0}^{t}J_{dev}(t,\tau)\frac{\partial s_{ij}}{\partial\tau}d\tau$

$\varepsilon_{kk}^{cr}(t) = \int_{0}^{t}J_{vol}(t,\tau)\frac{\partial\sigma_{kk}}{\partial\tau}d\tau$

Independent $J_{dev}$ and $J_{vol}$ permit different time dependence for deviatoric and volumetric creep. A common practical model assumes their ratio is constant over time and uses one specific creep function $C(t,\tau)$ and a constant creep Poisson ratio $\nu_{c}$.

$\varepsilon_{ij}^{cr}(t) = \int_{0}^{t}C(t,\tau)\left\lbrack \left( 1 + \nu_{c} \right)\frac{\partial\sigma_{ij}}{\partial\tau} - \nu_{c}\frac{\partial\sigma_{kk}}{\partial\tau}\delta_{ij} \right\rbrack d\tau$

The IsoElasticity + LongTerm, Concrete implementation uses this common model and takes $\nu$ from IsoElasticity in place of a separate input $\nu_{c}$. Uniaxial compressive creep then reduces to the axial component $C\sigma$ and transverse component $- \nu C\sigma$.

### 1.3.3 Compressive principal stress path

For long-term concrete creep, tensile stress histories, including those just before cracking, do not directly enter the creep history. Convert the stress vector to a symmetric tensor, retain the compressive principal components and transform the tensor back to the material-axis stress vector ordering.

$\mathbf{\sigma}^{c} = \sum_{i}^{}\min\left( \sigma_{i},0 \right)\mathbf{n}_{i} \otimes \mathbf{n}_{i}$

The creep-driving increment is

$\Delta\mathbf{\sigma}_{n}^{c} = \mathbf{\sigma}_{n + 1}^{c} - \mathbf{\sigma}_{n}^{c}$

This definition distinguishes tension from compression at zero stress in each principal direction. If the principal axes are inclined to the element axes, the reconstructed compressive tensor may contain shear components. Isotropic compliance also induces transverse creep scaled by $- \nu$ in a tensile principal direction orthogonal to a compressive one.

During a compression-to-tension increment, $\Delta\mathbf{\sigma}_{n}^{c}$ unloads the existing compression and partially reverses the chain history. Once the path is tensile, further tensile stress does not enter the creep history directly and the existing chain state decays naturally.

$\exp\left( - \frac{\Delta t_{n}}{\lambda_{\alpha}} \right)$

### 1.3.4 Kelvin chain approximation and internal variables

The ConcreteTime function supplies $C(t,\tau)$ as a function of loading age $\tau$ and current time $t$. To avoid storing the entire stress history, fit $C(t,\tau)$ with a Kelvin chain whose retardation times are logarithmically spaced.

$\lambda_{\alpha} = \lambda_{1}10^{\alpha - 1},\quad\quad\alpha = 1,\ldots,m$

$C(\tau + s,\tau) \approx \sum_{\alpha = 1}^{m}c_{\alpha}(\tau)\left\lbrack 1 - exp\left( - \frac{s}{\lambda_{\alpha}} \right) \right\rbrack$

Store an internal variable $\mathbf{q}_{n}^{\alpha}$ for each Kelvin chain term. During interval $\Delta t_{n} = t_{n + 1} - t_{n}$ the existing chain history produces a creep strain increment, and the new compressive stress-path increment enters the next chain state.

$\Delta\mathbf{\varepsilon}_{n}^{cr} = \sum_{\alpha = 1}^{m}\left\lbrack 1 - exp\left( - \frac{\Delta t_{n}}{\lambda_{\alpha}} \right) \right\rbrack\mathbf{q}_{n}^{\alpha}$

$\mathbf{q}_{n + 1}^{\alpha} = \mathbf{q}_{n}^{\alpha}\exp\left( - \frac{\Delta t_{n}}{\lambda_{\alpha}} \right) + c_{\alpha}\left( t_{n + 1} \right){\bar{\mathbf{S}}}_{\nu}\Delta\mathbf{\sigma}_{n}^{c}$

Here ${\bar{\mathbf{S}}}_{\nu}$ is isotropic compliance normalized by $E = 1$. Store the increment $\Delta\mathbf{\sigma}_{n}^{c}$ derived from the compressive principal stress path.

### 1.3.5 Relation to UGeneric + LongTerm, Concrete

UGeneric + LongTerm, Concrete is a uniaxial concrete material. Its creep-driving stress uses only the uniaxial compression path.

$\Delta\sigma_{n}^{c} = min\left( \sigma_{n + 1},0 \right) - min\left( \sigma_{n},0 \right)$

IsoElasticity + LongTerm, Concrete applies the same compression-only principle in principal stress space. The uniaxial model stores scalar compressive stress history. The multiaxial model stores the history of the tensor reconstructed from compressive principal stresses.

### 1.3.6 Scope and limitations

This formulation applies to isotropic linear aging viscoelasticity and compression-dominated concrete creep. If cracking, damage or uneven drying produces significant anisotropy, a single $\nu$ and normalized isotropic compliance may be insufficient. Tensile stresses do not contribute directly to creep history. Assess conservatism separately for tensile regions after prestressing, tensile paths just before cracking or problems dominated by tensile creep.

## 1.4 References

1. Ministry of Construction and Transportation (1999), Structural Concrete Design Standard (in Korean).

2. Ministry of Construction and Transportation (2000), Highway Bridge Design Standard, Korean Society of Civil Engineers (in Korean).

3. Ministry of Construction and Transportation (2000), Highway Bridge Design Standard and Commentary, Korean Society of Civil Engineers (in Korean).

4. AASHTO (2004), AASHTO LRFD Bridge Design Specifications, 3rd ed., American Association of State Highway and Transportation Officials.

5. A. Aili, M. Vandamme, J.-M. Torrenti, B. Masson (2015), Theoretical and practical differences between creep and relaxation Poisson’s ratios in linear viscoelasticity, Mechanics of Time-Dependent Materials, 19(4), 537–555.

6. American Concrete Institute (1997), Prediction of Creep, Shrinkage, and Temperature Effects in Concrete Structures, ACI 209R-92 (Reapproved 1997).

7. Z. P. Bažant (ed.) (1988), Mathematical Modeling of Creep and Shrinkage of Concrete, Wiley, Chichester.

8. Comité Euro-International du Béton (1993), CEB-FIP Model Code 1990, Thomas Telford.

9. K. S. Gopalakrishnan, A. M. Neville, A. Ghali (1969), Creep Poisson’s ratio of concrete under multiaxial compression, ACI Journal, 66(12), 1008–1020.

10. TNO, DIANA User’s Manual, TNO DIANA.
