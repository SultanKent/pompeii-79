# Pompeii 79 — Before the Ash

[Play online](https://pompeii-79.pages.dev/) · 58.6 · English / Русский

Explore Pompeii on foot. The first visit starts in V.1 with High graphics. Select **RU** for Russian. Use **E** to read, **J** for your journal, **M** for the map and **K** for the venues.

## Run locally

Use Python 3.9 or later. From the repository root run `python start.py`. The launcher checks the game files before opening a local web server.

## Reproduce and check the release

Run `python verify.py` with Python 3.12. It reconstructs the 58.5 base from the unchanged assets and three original files in `build/original`, applies the geometry and display changes to a temporary copy and compares SHA-256 checksums against both manifests. Then it tests the local launcher. This repository contains the working web release and the incremental build for 58.6. The JavaScript bundle is compiled.

## Publish an update

Cloudflare Pages uses Direct Upload. Pushing to GitHub alone does not publish a new version. Review and verify the release, commit it to main and push. From a clean checkout with an authenticated Wrangler CLI, run the following command.

```sh
wrangler pages deploy public --project-name pompeii-79 --branch main
```

Cloudflare Pages serves only `public/`. The public GitHub repository also includes the build scripts and release manifests. Asset credits and third-party notices are included in the game.
