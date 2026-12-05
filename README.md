<div align="center">
<img src="assets/logo.svg" width="100" alt="Aesthion logo">
<h1>Aesthion</h1>
<p><strong>Computational Aesthetics &amp; Multimodal Art Systems</strong></p>
<p>Analyze visual structure. Compare transformations. Build reproducible art workflows.</p>
<p><img src="https://img.shields.io/badge/version-0.1.0--beta.3-658d83" alt="Version"> <img src="https://img.shields.io/badge/processing-local--first-253c43" alt="Local first"></p>
</div>

## Overview

An experimental computational art workbench inspired by Chinese painting analysis. The foundation provides real, deterministic pixel computation rather than simulated measurements. This independent implementation is not yet a full migration of the original nine-module application.

## Capabilities

- Side-by-side image analysis, local browser processing.
- Five-bin luminance distribution and normalized Shannon entropy.
- Adjustable light-region proxy, darkness-weighted centroid, edge contrast and chroma.
- Comparative metrics, configurable ink/blank heuristic and JSON report export.
- Generated demonstration and engine regression tests.

- Spatial grid diagnostics: ink density, light-region ratio and local edge contrast overlays.
- Otsu histogram split and horizontal/vertical darkness balance.
- Versioned JSON report with spatial cell data.

- Professional three-column workspace with independent image viewports, diagnostic layer switching, cursor-anchored zoom, pan, fit and rectangular ROI analysis.
- Region reports contain pixel bounds and measured image features (sampled resolution); no image uploads to a server.

- Configurable four-component visual profile with normalized contributions and explicit missing-data handling.
- Contextual spatial deviation overlay and same-profile reference/variation verification.
- Local report snapshot history (20 entries), JSON export and deletion; no image storage.

## Quick start

No build dependencies or model API keys. From the repository root:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080 and load the generated demo or your images. Run regression tests with Node.js 20+:

```bash
npm test
```

## Validation & releases

The Validation workflow checks the engine and spatial tests on Node.js 20 and 22. The **Publish pre-release** workflow runs on package.json changes pushed to main, or can be triggered manually. Existing release versions are not overwritten. It validates the committed code, creates a versioned source archive and SHA-256 checksum, and publishes a pre-release from the package version. Each version must be unique. Workflow execution requires repository Actions permissions.

## Roadmap

| Milestone | Scope |
|---|---|
| 0.1 | Foundation, local visual analysis |
| 0.2 | Vue/TypeScript migration, backend and projects |
| 0.3 | Multi-axis evaluation and verified correction |
| 0.4 | Procedural ink rendering |
| 0.5 | Audio synthesis and optional model providers |
| 0.6 | Visual workflows and plugins |

## Limitations

Light-region ratio is not semantic blank-space detection. The index is a heuristic, not artistic quality or authentication. No trained model, audio engine, backend, or desktop integration is currently included. Original archive, artwork files and database are not included. Demo images are generated procedurally. No redistribution license has been selected; public visibility alone does not grant permission to reuse code.

[Methodology](docs/architecture.md) · [Development history](CHANGELOG.md)
