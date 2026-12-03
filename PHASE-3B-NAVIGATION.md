# Phase 3B.2 — Navigation and information architecture

Base: revised Phase 3B.1 ZIP (homepage title without period). Five consistent navigation categories across 40 content pages; standalone 404 retained. Breadcrumbs on 39 interior content pages; chapter selector and neighboring links on 20 chapter pages. Chapter directory grouped into four thematic sections without changing sequence. Added navigation.js for dropdown dismissal and chapter selection. Existing search retained, not reindexed.

## Checks
- 1,719 local href/src references checked, including fragments; no unresolved targets.
- Chromium with embedded local assets: six representative pages (home, directory, chapters 1/10/20, knowledge center) at 390, 768 and 1440 px; 90 menu open/Escape checks passed; no runtime errors or horizontal overflow after tablet breakpoint correction.
- Chapter selectors contain 20 options on tested chapters; directory contains 20 chapter links; Bayesian search returned matches.
- Chapter jump actual hosted navigation not tested; local assets embedded for browser tests. Physical devices, screen reader, comprehensive keyboard traversal, hosted HTTP and visual review remain pending.
- No deployment or GitHub change. Prior scholarly release gates remain.
