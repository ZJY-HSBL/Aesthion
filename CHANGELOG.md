# Changelog

## 0.1.0-beta.3 — 2026-12-05

- Add configurable four-component computational aesthetics profile and per-component score contributions.
- Detect contextual deviations using neighboring spatial-cell medians and expose an overlay.
- Verify reference/variation score changes under identical profiles and reject incomparable feature coverage.
- Add local history for up to 20 report snapshots, export and deletion; report schema v4.
- Add aesthetics regression tests and automatic pre-release trigger for package version changes.

## 0.1.0-beta.2 — 2026-12-05

- Replace landing-page layout with navigation, two interactive viewports, inspector and comparison panel.
- Implement cursor-anchored zoom, pan, fit, keyboard navigation and rectangular ROI selection.
- Add sampled-pixel ROI analysis and report schema v3; preserve full-image and spatial metrics.
- Add geometry tests and CI syntax checks for new modules. Framework migration remains pending.

## 0.1.0-beta.1 — 2026-12-05

- Add spatial diagnostics, grid heatmaps, Otsu threshold estimation and darkness balance.
- Extend report schema to v2 with cell-level measurements.
- Align diagnostic overlay cell boundaries exactly with the sampled pixel partition.
- Add Node.js CI and manually triggered pre-release packaging with SHA-256 checksums.
- Add spatial regression tests and document reproducible formulas.
- Preserve the standalone browser architecture; framework migration remains pending.

## 0.1.0-dev — 2026-12-05

- Initialize Aesthion branding and standalone browser workspace.
- Implement pixel-derived luminance distribution, entropy, light-region ratio, centroid, edge contrast and chroma.
- Add comparison, configurable heuristic, generated demo, JSON export and engine regression tests.
- Exclude original images, local database and source code pending migration/rights review.

Development milestone only; no GitHub Release published.
