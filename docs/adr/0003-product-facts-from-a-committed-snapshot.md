# Product facts come from a committed snapshot of the Oxide repo

A sync script extracts the marked README sections, the Concepts allowlist from GLOSSARY.md and the GitHub release data at the latest stable tag into a committed snapshot; builds never touch the network. A daily or dispatched workflow commits snapshot changes to `chore/content-sync` and opens or updates a pull request targeting `main` (never pushing directly to protected `main`), so CI (`checks` and `e2e`) gates the merge. A missing marker or allowlisted term fails the sync and leaves the last good snapshot live.
