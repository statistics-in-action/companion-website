# Phase 3A.3 — Numerical audit

Reviewed the actual JavaScript from the cumulative reference-audit archive. Corrected Chapter 9 to use p ≤ α, including the exact boundary, and clarified its prompt. This is a stated decision convention.

## Chapter hub exhaustive slider checks

Independent Python/NumPy/SciPy reference expressions compared with actual JavaScript outputs at every permitted slider value. Chapter 3 checks the displayed bin width, not histogram counts. Chapter 8 uses rounded 1.96.

| Chapter | Activity | Values tested | Reference at default | Maximum absolute error |
|---|---|---:|---:|---:|
| 1 | Representation detective | 101 | 5.000000 | 0 |
| 2 | Nonresponse laboratory | 19 | 120.000000 | 0 |
| 3 | Histogram workshop | 10 | 3.000000 | 0 |
| 4 | Outlier detective | 101 | 16.666667 | 0 |
| 5 | Diagnostic evidence | 50 | 50.000000 | 1.4210855e-14 |
| 6 | Standard score explorer | 61 | 0.500000 | 0 |
| 7 | Sampling precision | 200 | 2.400000 | 0 |
| 8 | Interval precision | 197 | 3.919928 | 0.00021609276 |
| 9 | Decision threshold | 41 | 1.000000 | 0 |
| 10 | One-sample t statistic | 41 | 1.500000 | 0 |
| 11 | Between versus within | 101 | 2.500000 | 0 |
| 12 | Interaction explorer | 31 | 3.000000 | 0 |
| 13 | Risk difference | 51 | -15.000000 | 0 |
| 14 | Expected count detective | 41 | 1.250000 | 0 |
| 15 | Fit the line | 91 | 121.000000 | 4.5474735e-13 |
| 16 | Adjusted prediction | 15 | 71.000000 | 0 |
| 17 | Logistic curve | 121 | 50.000000 | 1.4210855e-14 |
| 18 | Rank explorer | 91 | 8.000000 | 0 |
| 19 | Survival step | 11 | 0.640000 | 1.110223e-16 |
| 20 | Bayesian updating | 21 | 0.583333 | 0 |

Total: 1395 checks; maximum error 0.00021609276; tolerance 0.001.

## Advanced laboratory

159 combinations of minimum, default and maximum settings across 20 modules produced finite result and SVG strings. This is a numerical smoke test, not proof of accuracy or visual validity. Selected independent reference values:

| Activity | Reference value | JavaScript default result |
|---|---:|---|
| Diagnostic testing and base rates | 0.161017 | PPV = 0.161; TP 95, FP 495, FN 5, TN 9405 per 10,000 |
| Binomial event counts | 6.000000 | Mean 6.000; SD 2.049 |
| Precision and sample size | 3.326169 | 95% margin of error 3.326 |
| Statistical power | 0.892519 | Power 0.893; beta 0.107 |
| ANOVA variance ratio | 10.000000 | F(2,27) = 10.000 for 3 groups of 10 with means 0, d, 2d |
| Chi-square cell contributions | 16.000000 | χ²(1) = 16.000; expected count 25 in each cell |
| Collinearity and VIF | 2.777778 | VIF 2.778; SE multiplier 1.667 |
| Bayes factor for a point null | 3.220601 | BF10 = 3.221; alternative versus point null |

## Remaining limitations

The selected advanced reference values are displayed for comparison, not an exhaustive assertion-based test. Random simulations, full Bayesian and modeling labs, all worked solutions, native software, browser rendering and external scholarly review remain outstanding. No deployment.
