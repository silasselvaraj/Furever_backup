# Furever — Hackathon Submission

Furever brings together a shared street-dog registry, photo identification, Pet Dog profiles, care timelines, lost/found reporting, and an observation-only care assistant.

## Judges: start here

**[Download the Windows setup package](https://github.com/vaishnavirajendra20/Furever/releases/download/hackathon-submission-v1.0.2/Furever-Judges-Windows-v1.0.2.zip)** · **[Release page](https://github.com/vaishnavirajendra20/Furever/releases/tag/hackathon-submission-v1.0.2)**

1. Download **Furever-Judges-Windows-v1.0.2.zip** from the release's Assets section. GitHub's automatic “Source code” downloads are not the runnable package.
2. Extract the complete ZIP into a writable folder.
3. Double-click **Setup.exe** and keep its progress window open until it finishes.
4. Double-click **Run Furever.exe**. The website opens automatically.
5. Use **Stop Furever.exe** when finished.

Setup installs missing prerequisites and downloads the enabled AI models automatically. The trained breed/identity checkpoint is included in the release ZIP. Judges do not need to enter terminal commands, install Node.js, build the website, transfer models, or set up CUDA.

Initial setup requires internet, Windows 10/11 x64, and at least 12 GB free disk space. Downloads can take time; the setup window shows stages, activity, elapsed time, live details, errors and Retry. Windows may request approval for a prerequisite installer or show a reputation warning for the unsigned launcher. Vision runs on CPU for compatibility and can be slow. Keep the extracted folder in its installation location.

## Try Furever

- Find a street dog: search the community registry or identify a clear dog photo, then inspect its shared care passport.
- Add a sighting or submit a found-dog report.
- Sign in as a Pet Dog owner, create a pet, upload a photo, and explore its profile and care timeline.
- Ask the care assistant about observations. Matching is advisory; the assistant does not diagnose, prescribe, or provide dosage instructions. The health-image predictor intentionally abstains.

## What this branch contains

This is the clean judge-facing branch. [SUBMISSIONS/Furever](SUBMISSIONS/Furever) contains the submitted application source, prebuilt web assets, setup worker, launcher source, instructions, credits, and release manifest. Large model weights and compiled launchers are distributed in the release ZIP rather than Git.

**Use the release ZIP to run the app.** This source branch deliberately omits those binaries. `release-package-manifest.json` records the complete release package, including its binary assets; it is not an installable source-only manifest.

**[Explore all development work on main](https://github.com/vaishnavirajendra20/Furever/tree/main)** — the full project, implementation plans, tests, model/dataset documentation, packaging source, and development history remain there.

## Verification and limits

The package passed four isolated checks covering archive/hash/privacy boundaries, website routing and API/progress streaming, backend failure handling, and a migrated backend with account/pet creation and profile access controls. Windows PowerShell 5.1 startup, Windows path conversion, download/hash reuse, and owned-process shutdown checks passed. Enabled vision/OCR loaders were exercised with existing cached assets; real assistant generation and embedding checks passed locally.

Installation on a completely fresh Windows computer has not been certified. Setup tests its prerequisites and models on the machine where it runs. No claim of clinical accuracy or production readiness is made.

See [credits](SUBMISSIONS/Furever/CREDITS.md), [model documentation](SUBMISSIONS/Furever/app/MODEL_CARD.md), and [dataset provenance](SUBMISSIONS/Furever/app/docs/SHARED_DATASETS.md).

The repository is currently private. These branch and release links require repository access until its owner makes the repository public.
