# Jetson 3030

Jim Wentworth’s interactive archive of creative work, teaching, and personal history.

[Open Jetson 3030](https://jimwentworth.github.io/CommingledBits/) · [Publishing guide](AGENTS.md) · [2026 checkpoint](https://github.com/JimWentworth/CommingledBits/tree/archive/2026)

## Publishing

As of December 21, 2026, `main` in this repository is the working copy. GitHub Pages publishes from its root. All new work goes here, including dashboard refreshes. The [original site](https://jetson-3030-jw26.jimwentworth.chatgpt.site/) remains at version 396 as a historical reference. Its external links may change over time.

The static site starts at [index.html](index.html). No build step is required. For local playback, run `python3 -m http.server 8000` at the repository root and open http://localhost:8000/. Use an HTTP server so the browser can load scripts, frames, and media with their usual origin rules.

## Migration baseline

The initial import copies the 1,157 published files of Jetson 3030 version 396 from the Sites source commit `2904844f60174f0588f0426894f2eb6e04a7fdfd`. The contents of the original dist directory are at the repository root. The source site's deployment configuration and version history remain with that service.

- [Academic Years](campus.html) is the current guide.
- [Boulder preview](boulder-map.html) includes the Continuing Education Center photograph.
- [Campus artwork](campus-art/) holds separate design files. These are illustrations, not survey maps.
- [SHA256SUMS](SHA256SUMS) records the files in this import. Run `sha256sum -c SHA256SUMS` at the import commit to check the files.

External destinations and remotely hosted media still depend on their original hosts. Browser progress, including passport stamps, is stored separately for each origin. The designer navigation is a convenience for visitors. The contents of this public repository are accessible without a combination.

For GitHub Pages, the publishing source is main at the repository root. Preserve relative paths and filename case when adding new rooms.

## Original media

Five large films are stored as lossless byte segments in import/. The static site joins them in the browser when selected. Playback waits for the full download of each selected film (14–22 MB). No transcoding or external video host is involved.

To reproduce the original site, first check out the [import commit](https://github.com/JimWentworth/CommingledBits/commit/8cca9e984e02ddb89edc403e82cc4a934ab27c75) in a separate worktree. Then in a fresh directory, run `python3 restore.py ../jetson-original`. This restores all five MP4s, the original three playback-related files and the five campus illustrations. The script verifies every restored file against the original SHA-256 manifest.
