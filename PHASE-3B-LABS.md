# Phase 3B.4 — Interactive laboratory design

Redesigned lab.html, bayesian.html and modeling.html with a shared four-step workflow, experiment directories, responsive controls/results panels for 25 specialized modules, improved result typography, focus outlines and slider styling. Corrected the outdated 51-activity notice on the general lab page to describe its 31 activities. All JavaScript files are byte-identical to the previous package; no calculation changes.

Chromium tests using embedded local CSS and scripts at 390 and 1440 pixels: selected all 20 expanded and 9 discovery experiments and changed the first slider to its maximum; changed all sliders to maximum and clicked reset for each of 10 Bayesian and 15 modeling modules. 108 module/viewport checks, no runtime errors or document horizontal overflow at the final tested states. These are smoke tests, not exhaustive visual, numerical or accessibility validation. The two standalone general demonstrations and 20 chapter demonstrations were not interaction-tested in this pass. Hosted testing, physical devices and screen readers remain pending.

No GitHub or Cloudflare changes. Private instructor archive remains separate.
