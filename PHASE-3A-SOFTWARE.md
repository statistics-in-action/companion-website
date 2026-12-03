# Phase 3A.5 — Software instructional review

Scope: source review of 10 Software Studio lessons, 20 JASP workflows, Bayesian R examples and project workbook. No R, JASP or Microsoft Excel runtime available; native execution and current JASP menu verification remain release gates.

## Changes
- Clarified aggregated contingency-table setup in JASP and paired mean difference versus p-value in Excel/JASP.
- Normal upper tail Excel formula now uses the actual CSV cell A2.
- Added independently computed two-way cell means and multiple/logistic regression coefficients to JASP self-checks.
- Corrected Bayesian R expected-loss example to use the same event probability convention as JavaScript.
- Added base-R reproducibility script projects/software-checks.R (not executed).

## Independent reference values (Python/SciPy/statsmodels)

- Stress mean 19.667500; sample SD 2.957238.
- 95% t interval (np.float64(19.009398811252147), np.float64(20.325601188747854)).
- One-sample t against 20: TtestResult(statistic=np.float64(-1.0056579538486279), pvalue=np.float64(0.31765053258347337), df=np.int64(79)).
- Paired Followup minus Baseline: TtestResult(statistic=np.float64(-6.907340508431052), pvalue=np.float64(1.1231335941843644e-09), df=np.int64(79)).
- Welch Control minus Intervention: TtestResult(statistic=np.float64(1.867068433536213), pvalue=np.float64(0.06573513135252704), df=np.float64(76.26242615948092)).
- Pearson r: -0.466459.
- Exact binomial p: 8.58055987e-06.
- Adjusted regression: {'Intercept': 29.497323826251947, 'Sleep': -1.3473495825550388, 'Age': -0.013246012547474588}.
- Logistic regression: {'Intercept': -5.624835815430658, 'Age': 0.04570358491354909, 'Stress': 0.11650337177461265}.

Workbook opened with openpyxl; formulas inspected, not recalculated by Excel. JASP survival and Bayesian options remain version-dependent. Full menu-by-menu execution, workbook calculation and R execution pending. No publisher screenshots added. No deployment.
