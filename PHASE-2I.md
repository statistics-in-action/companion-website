# Phase 2I — consolidated review release

Status: local review candidate, not cleared for public distribution. No GitHub or Cloudflare action performed.

## Completed checks and fixes
- 41 HTML pages; 1,587 local href/src references checked (including fragments and root-relative paths); no broken targets or duplicate IDs.
- 17 JavaScript files passed Node syntax checks.
- Chromium direct navigation was blocked by environment policy. An alternative test loaded each page with local CSS and scripts inlined, at 390px viewport. No page errors or horizontal document overflow after removing the unrelated quiz script from projects.html. Range controls were exercised at individual endpoints; this is not exhaustive combinations or a deployed-site test.
- Expanded search index from 323 to 428 entries, including the new laboratories and project pathways.
- Added current-page navigation semantics, focus styling, live result announcements and responsive refinements.
- Corrected diabetes scaling documentation and privacy wording about authentic data.
- Corrected deployment instructions to use the existing companion-website repository.
- Selected Bayesian benchmarks checked: Beta(17,7) mean 0.7083, equal-tailed interval approximately [0.516,0.868], BF10 3.221 for 15/20 against a uniform alternative.
- Excel workbook opens with openpyxl: Data and Practice sheets, five formulas. Excel calculation not executed. Student PDFs readable by pdfinfo (22 and 1 pages); full visual inspection not performed.
- Private assessment PDF and reference R script absent from public-facing website tree. Common credential patterns scanned; no matches. Earlier formative self-checks remain intentionally public.

## Release gates — owner review required before public upload
1. Obtain publisher permission for cover, branding and public companion materials. Confirm edition and ISBN metadata.
2. Independently verify redistribution rights for all three historical datasets and their accompanying source documentation. Until then use this package locally only. Do not publish these files merely because they are available through Python libraries.
3. Verify all 20 research citations against publisher/PubMed metadata and full text; confirm access and alignment of questions with actual methods. Hypothetical exercises are not published findings.
4. Complete independent statistical review of all activities, including boundary cases and model assumptions; selected checks do not certify every formula.
5. Run R scripts in R, recalculate workbook in Excel, verify JASP menu instructions in the intended version. No native JASP files supplied.
6. Test real HTTP hosting, downloads, local storage, keyboard navigation, screen reader behavior, contrast, and mobile devices. Inlined browser checks are limited and do not establish accessibility conformance.
7. Keep the separate instructor archive off the public repository. Public GitHub is not private even with robots.txt restrictions.

See DEPLOYMENT.md for handoff. Earlier phase reports remain as historical records.
