# Judge publication handoff — 2026-11-20

## Update v1.0.1 — 2026-12-04

- Main now includes the verified mobile navigation and care-flow refresh at commit `07a3add`: menu symbols, shorter photo-identification copy, emergency-first sighting capture, Pet Dog login entry, and compact icon shortcuts for long Pet Dog profiles.
- The Windows judge package was rebuilt from that main commit and its isolated package checks passed before publication. Release `hackathon-submission-v1.0.1` replaces the README download target while keeping v1.0.0 available as a rollback.

- Repository: `vaishnavirajendra20/Furever`; visibility remains private at the user's request. It can be made public later. Judges need repository access while it remains private.
- Clean submission branch: `submission`. It has an independent root commit and contains only judge instructions and submission source/assets. It is not merged into `main`, and it is not the default branch.
- Published release: **Furever — Hackathon Submission**, tag `hackathon-submission-v1.0.0`, created from the submission branch. Assets: `Furever-Judges-Windows.zip` and `SHA256SUMS.txt`. GitHub's server-side SHA-256 digests and sizes were checked against the local files before publication.
- Judge entry: https://github.com/vaishnavirajendra20/Furever/tree/submission
- Download page: https://github.com/vaishnavirajendra20/Furever/releases/tag/hackathon-submission-v1.0.0
- Full development branch: https://github.com/vaishnavirajendra20/Furever/tree/main
- Main remained at `85b63b312f79c53cc5e2184d995f4aa125719162`, both locally and remotely. Its working files and existing local setup were not changed by publication.
- Four isolated package checks passed before upload. Windows PowerShell startup/path conversion, automatic download/checksum reuse, and owned-process shutdown had passed. Fresh-PC installation certification remains outstanding; no production or clinical certification is claimed.
- Model weights and compiled launchers belong in release assets, not the source Git tree. Runtime databases, private photos, logs, credentials and partially installed local setup state were excluded.
- Future fixes: use the complete development project and packaging workflow on `main`, verify the new ZIP, update the submission source snapshot, and publish an updated release asset or a new version with matching checksums and instructions. Previously downloaded copies do not update automatically. Do not merge this independent submission branch into `main` merely to publish a download.

The application implementation ledger in `Furever/app/PROJECT_STATE.md` is a snapshot from the packaged source. This file records the later branch/release publication without editing the development checkout.
