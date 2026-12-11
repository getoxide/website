# Copy deck

The site-owned words the build works from. Updated to reflect Oxide's current architecture: a native Rust and GPUI desktop app whose plain terminals group under the Project their folder is in, the split Terminal | Code centre, Issues and Pull request Surfaces, and macOS, Windows and Linux (x64 and arm64) releases.

Build issues **cite** this file; they never copy it. A change to a locked string is a PR to this file, approved by Lorenzo or Matteo.

## How to read this deck

| Level | Meaning | Who may change it |
| --- | --- | --- |
| **Locked** | Rendered verbatim, punctuation included. | A PR to this file. The hero needs a new ticket. |
| **Outline** | The section headings are fixed. The key sentences are fixed in meaning; the build may adjust their grammar to fit the running text around them. | The build writes the running text; Lorenzo or Matteo approves it in PR review. |
| **Derived** | Rendered from the Oxide snapshot, never written here. | The Oxide repo. |

### Tokens

A `⟨…⟩` token is never typed out: the build renders it from the committed snapshot, so a product fact has one source ([Content sourced from the Oxide repo](https://github.com/getoxide/website/issues/12)).

| Token | Renders | Source |
| --- | --- | --- |
| `⟨definition⟩` | The canonical definition | `site:definition` marker |
| `⟨platforms⟩` | The supported platforms, e.g. "macOS on Apple Silicon, Windows (x64, arm64) and Linux (x64, arm64)" | Derived from the release assets in the snapshot, or from the README Install table before any release exists. |
| `⟨requirements⟩` | The Requirements section (`git`, optional `gh`) | `### Requirements` in the README |
| `⟨version⟩`, `⟨release-date⟩` | Latest stable version and its date | GitHub release metadata in the snapshot |
| `⟨asset-size:macos⟩`, `⟨asset-size:windows⟩`, `⟨asset-size:linux⟩` | Installer size | Release metadata in the snapshot |

`[label](target)` marks a link. A target starting with `README#` points at that README section on GitHub at the pinned tag.

### Rules every string here follows

1. The canonical definition is never reworded; where it appears, it is `⟨definition⟩`.
2. None of the banned phrases from Copy (`copy-lint` rule 2) appears: "10x", "magic", "army of agents", "the only", "agentic engineering", "senior", "write code with Oxide", "code with Oxide", "Oxide writes code", "the most complete", "the best" and "the main app" (not bare "the main", which would match "the main branch").
3. "GUI" never appears on any page.
4. Glossary terms are capitalised (Project, Terminal, Command block, Surface, Files view, Code workspace, Session restore, In-app update, Package install, New Terminal picker, Terminals view, Settings).5. Product facts (platforms, requirements, licence, telemetry, API key, version) are tokens or links, never typed out. Three hand-written exceptions: the footer trust line, the unsupported-platform line on `/download` and the measurement note under `/features` → Performance, which names the machine and the version it measured. "Free" and "open-source" come from the canonical definition, so they count as identity and may appear in titles and descriptions; "MIT" is the licence fact and may not.
6. Oxide provides plain terminals; whatever runs in them uses its own CLI and login. Never "write code with Oxide".

## Metadata: every page

Rendered `<title>` follows the template `%s · Oxide` from [Machine-readable layer](https://github.com/getoxide/website/issues/14); the home title is the exception. Descriptions are 120–160 characters and unique. The `<title>` column below is the full rendered string. **All locked.**

| Path | H1 | `<title>` | Meta description |
| --- | --- | --- | --- |
| `/` | Your terminal for agentic coding. | Oxide: a desktop terminal app for your GitHub Projects | Open a terminal in any folder and run whatever you want in it. Oxide groups terminals by repository and keeps its files, issues and pull requests nearby. |
| `/features` | Features | Features: terminals, code and GitHub · Oxide | Terminals grouped by the repository they're in, Command blocks, an editor beside the shell, and GitHub Issues and pull requests through your gh login. |
| `/guides` | Guides | Guides · Oxide | Five guides to Oxide: Terminals and Projects, running agent CLIs, the Code workspace and language servers, GitHub issues and PRs, and Linux packages. |
| `/guides/working-with-projects-and-terminals` | Working with projects, terminals and command blocks | Projects, terminals and command blocks · Oxide | Open terminals from the New terminal picker, see how they group under Projects as you cd, read Command blocks and get your session back after a restart. |
| `/guides/running-agents-in-oxide` | Running Claude Code, Codex and any CLI in Oxide | Running Claude Code and Codex in Oxide · Oxide | Run Claude Code, Codex or any other CLI in Oxide's plain terminals with your own shell config, and see from the sidebar which one is waiting for you. |
| `/guides/code-workspace-and-language-servers` | Editing code beside your terminals with on-demand LSPs | Code workspace and language servers · Oxide | Browse files in the sidebar, open them in the Code workspace beside your terminal, and install language servers for Rust, TypeScript, Python or C/C++. |
| `/guides/github-issues-and-pull-requests` | From GitHub Issue to merged pull request in Oxide | GitHub Issues and pull requests · Oxide | Triage GitHub Issues with sub-issues and labels, open pull requests, watch CI checks, and merge or turn on auto-merge from the right dock in Oxide. |
| `/guides/linux-packages-and-updates` | Installing, verifying and updating Oxide on Linux | Linux packages and updates · Oxide | Install Oxide on Linux with AppImage, .deb or .rpm for x64 and arm64, configure the signed APT and DNF repositories and verify every download. |
| `/docs/quick-start` | Quick start | Quick start · Oxide | Check what Oxide needs, open a Project, start as many plain terminals as you like, browse Files and open Issues or pull requests in four steps. |
| `/faq` | Frequently asked questions | FAQ · Oxide | Answers about Oxide, the open-source desktop terminal app for GitHub Projects: what it is, running agent CLIs in it, supported platforms and privacy. |
| `/changelog` | Changelog | Changelog · Oxide | Every stable Oxide release, newest first: breaking changes, new features and fixes, with a link to the full release notes on GitHub for each version. |
| `/download` | Download Oxide | Download · Oxide | Download Oxide for macOS, Windows and Linux (x64 and arm64) from GitHub Releases, configure the signed APT or DNF repository, and verify the file. |
| 404 | Page not found | Page not found · Oxide | *(none: not indexable, not in the sitemap)* |

The home description deliberately does not repeat the canonical definition: the definition is already in the body below the hero and in the `SoftwareApplication` description. The home `<title>` is also the home `og:title`.

## Home

### Hero *(locked)*

- **H1**: Your terminal for agentic coding.

The H1 has no subheadline under it. It is the share card's only line, word for word ([Social and share assets](https://github.com/getoxide/website/issues/23)). If the hero changes, the card follows it.
- **Primary button** *(locked)*: Download Oxide → `/download`
- **Secondary button** *(locked)*: View on GitHub → `https://github.com/getoxide/oxide` (event `github-cta`)
- **Platform line** *(locked)*: `⟨platforms⟩` · Pre-release

Below the hero, centred: `⟨definition⟩`, then the trust line (fixed by [Page inventory and site structure](https://github.com/getoxide/website/issues/9)).

### Proof points *(locked)*

Section heading: **From Project to pull request**

Four steps in order, each ending with a link labelled **Learn more** to its `/features` anchor. Its accessible name includes the heading ("Learn more about Projects").

| # | Heading | Sentence | Link |
| --- | --- | --- | --- |
| 1 | Projects | Open a Terminal in any folder. If the folder is inside a Git repository, it joins that Project in the sidebar and follows you when you `cd`. | `/features#open-projects` |
| 2 | Terminals | Run a dev server, an agent CLI and a test watcher side by side. Each Terminal is your own shell, and switching between them leaves every process running. | `/features#many-terminals` |
| 3 | Code | The sidebar lists the files of the folder you're in. Open one and it appears in an editor beside the Terminal, with language servers when you want them. | `/features#files` |
| 4 | GitHub | List and file issues, open and review pull requests, watch CI and merge, all through your own `gh` login. | `/features#pull-requests` |

### Performance

Below the proof points: a statement and two figures, numbers only. The figures are the measured ones of `/features` → Performance.

Section heading: **Fast to open, light on memory**

Sentence: Oxide is written in Rust and draws its window on the GPU with GPUI.
| Figure | Label |
| --- | --- |
| 0.27 s | Launch to window |
| 78 MB | Memory in use |
## Closing CTA block *(locked)*

On every page except `/download`, identical everywhere ([Page inventory and site structure](https://github.com/getoxide/website/issues/9), internal linking rule 1).

- **Heading**: Try it on the repo you're working on.
- **Sentence**: Download Oxide, open a terminal in that folder and run what you'd run anyway. It's free and open source.
- **Primary button**: Download Oxide → `/download`
  - While the snapshot has no release at all (`none`, pre-launch previews only): **Get Oxide** → `/download`, so no button promises a download that does not exist.
- **Secondary button**: View on GitHub → `https://github.com/getoxide/oxide` (event `github-cta`)

## 404 *(locked)*

- **H1**: Page not found
- **Sentence**: There's nothing at this address. We don't move pages without a redirect, so if a link sent you here, it's a bug and we'd like to hear about it.
- **Links**: [Home](/) · [Docs](/docs/quick-start) · [Report a broken link](https://github.com/getoxide/oxide/issues/new)

## `/download`

The block order is fixed by [Download experience and pre-release state](https://github.com/getoxide/website/issues/13): Requirements → buttons → Linux repositories → signing note and verify link → unsupported-platform line. Then the page FAQ.

### Reassurance lines *(locked)*

**What Oxide needs** (above the buttons)

- **Heading**: What Oxide needs
- **Sentence**: `git` is required. The GitHub CLI (`gh`, logged in) is optional; Issues and pull requests need it. Anything you run in a Terminal, such as Claude Code or Codex, uses its own install and login.

**Buttons** (labels and targets from the snapshot)

| State | Primary | Secondary | Line under the buttons |
| --- | --- | --- | --- |
| `stable` | Download for macOS / Download for Windows / Download for Linux (the detected platform first) | the other platforms | Version `⟨version⟩` · `⟨release-date⟩` · [Release notes](/changelog) |
| `prerelease-only` | Download for macOS / Download for Windows / Download for Linux (the detected platform first) | the other platforms | Test pre-release `⟨version⟩`: it never reaches the in-app updater or the APT and DNF repositories. [Build from source](README#build-from-source) for the latest code. |
| `none` | Follow on GitHub → repository (event `github-cta`) | Build from source → `README#build-from-source` | No release yet. Oxide is pre-release software; follow the repository to hear about the first one. |

Each primary platform button carries a sublabel: macOS "Apple Silicon · .dmg · `⟨asset-size:macos⟩`", Windows "x64 · installer · `⟨asset-size:windows⟩`", Linux "x64 · AppImage · `⟨asset-size:linux⟩`". Additional builds (Windows arm64, Linux `.deb` and `.rpm` for x64 and arm64, and Linux arm64 AppImage) are listed directly underneath.

**Signing note** (under the buttons)

- **macOS**: macOS blocks the first launch because the build isn't notarized yet. Open it once, then choose **Open Anyway** in System Settings → Privacy & Security. [Full steps](README#opening-an-unsigned-build)
- **Windows**: SmartScreen may warn on first run. Choose **More info → Run anyway** after verifying the file. [Full steps](README#opening-an-unsigned-build)
- **Linux**: The `.rpm` is signed with the Oxide repository key and the `.deb` is covered by the signed APT `InRelease`; the AppImage is unsigned. Oxide needs Wayland or X11, Vulkan, `libxkbcommon` and `fontconfig`. [Full steps](README#opening-an-unsigned-build)
- **Verify link**: [Verify your download](README#verifying-a-download) with SHA-256 checksums and the build attestation.

**Unsupported platforms** (one quiet line)

- Intel Macs aren't packaged yet. [Build from source](README#build-from-source).
  - Hand-written exception to rule 5: nothing in the snapshot lists what is *not* supported.

### Page FAQ *(locked)*

Each question is an H3 with an anchor; answers are plain text, never collapsed. None repeats a question from `/faq`.

**Why does macOS say Oxide can't be opened?** `#macos-cant-be-opened`
Oxide's macOS builds aren't notarized by Apple yet, so Gatekeeper stops the first launch. Open the app once, then go to System Settings → Privacy & Security and choose Open Anyway. You only do this once; updates installed through Oxide are unaffected. [Full steps](README#opening-an-unsigned-build).

**How do I check that the download is genuine?** `#verify-download`
Every release lists SHA-256 checksums in its release notes and ships a build-provenance attestation that ties each file to the workflow run and commit that built it. Check the hash, or run `gh attestation verify` on the file. [Commands for every platform](README#verifying-a-download).

**How do Linux packages and updates work?** `#linux-packages`
Linux builds ship as AppImage, `.deb` and `.rpm` for both x64 and arm64. The AppImage uses In-app update, while a Package install updates through the signed APT and DNF repositories. [Linux installation guide](/guides/linux-packages-and-updates).

**How do I stay up to date?** `#updates`
On macOS, Windows and the Linux AppImage, Oxide checks for updates on its own; install them from the Update button in the titlebar or from Settings → Updates. Test pre-releases never reach the stable APT and DNF repositories. New versions and what changed are on the [changelog](/changelog). [How updates work](README#updates).

## `/features` *(outline)*

**H1**: Features *(locked, above)*

**Intro key sentence**: Oxide is a terminal first. The editor, the file tree and the GitHub tools all follow the Terminal you have selected and the Project it's in.

### The feature-name contract

One section per README Features lead-in, no more, no fewer. The **lead-in** column is the contract key the test compares with the `site:features` snapshot; the **heading** is what the page shows; the **anchor** is published and stable.

#### Group 1: Projects and plain terminals

Group key sentence: Open as many shells as you like, anywhere. The ones inside a repository are grouped under its Project.

| README lead-in | Heading | Anchor | Key sentences |
| --- | --- | --- | --- |
| Terminals that follow their folder. | Terminals that follow their folder | `#open-projects` | The sidebar lists your Terminals, each under the Project whose folder it's in. `cd` into another repository and the Terminal moves to that Project. |
| Many terminals. | Many terminals | `#many-terminals` | Run a dev server, an agent CLI and a test watcher side by side. The selected Terminal fills the centre; switching keeps each one's scrollback, working directory and running process. |
| Command blocks. | Command blocks | `#command-blocks` | Each command is kept together with its output, its duration and its exit status. The shell session persists, so `cd` and variables carry into the next block. |

#### Group 2: GitHub at hand

Group key sentence: The right dock has the Project's issues and pull requests, through your own `gh` login. Its files and an editor are next to the Terminal.

| README lead-in | Heading | Anchor | Key sentences |
| --- | --- | --- | --- |
| Issues. | Issues | `#issues` | List, read and create GitHub Issues for the Project through the GitHub CLI, with labels, sub-issues and the Activity Timeline. |
| Pull requests. | Pull requests | `#pull-requests` | List, read, create, review and merge pull requests, or turn on auto-merge while checks run. |
| Files. | Files and Code workspace | `#files` | The lower part of the sidebar lists the folder the selected Terminal is in and follows it as you `cd`. Open a file and the Code workspace takes half of the centre, beside the Terminal. |

Capture captions are constraints-only: the build writes them, describing what the real capture shows.

### Performance

After the feature groups, numbered after them, anchor `#performance`. Figures measured by hand on real hardware (December 2026); re-measure and update them when a release changes memory use or launch.

Heading: **Performance**

Sentence: There's no browser engine inside Oxide, so it opens fast and stays small. These are hand measurements on one machine, not a benchmark suite.

| Figure | Label | Detail |
| --- | --- | --- |
| 78 MB | Memory with the window open | The whole app's footprint, as Activity Monitor reports it, after a fresh launch. |
| 0.27 s | From launch to a window on screen | The median of ten warm launches. |

Measurement note: Measured on an Apple M1 with 16 GB of memory, running Oxide 1.0.4 with a fresh profile. Memory is the app's footprint 12 s after launch, the median of 5 launches.

## `/guides/working-with-projects-and-terminals` *(outline)*

**Job**: developers learning how Terminals, Projects, Command blocks and Session restore fit together in Oxide.

**Intro key sentence**: In Oxide you open Terminals, not Projects: each Terminal joins the Project whose folder it's in, keeps its commands as Command blocks and comes back after a restart with Session restore.

| Section heading | Key sentences |
| --- | --- |
| Opening Terminals and Projects | Click New terminal at the top of the sidebar, or press `Mod+N`, and pick where the shell opens: your home folder or one of the Projects Oxide found on your disk. |
| Multiple Terminals in one folder | A Project holds as many Terminals as you want, and `Mod+Shift+T` opens a new one next to the selected Terminal without going through the picker. |
| Command blocks and exit status | Every command you run becomes a Command block: the command, its output, how long it took and its exit status, kept together. |
| Session restore across restarts | Session restore is on by default: the next launch reopens your Terminals with their names, their folders and their last ten Command blocks. |

## `/guides/running-agents-in-oxide` *(outline)*

**Job**: people who want to run `claude`, `codex` or other CLI tools in Oxide's plain Terminals.

**Intro key sentence**: Oxide doesn't know about agents. A Terminal is a plain shell, so you start `claude`, `codex` or any other CLI exactly as you would anywhere else.

| Section heading | Key sentences |
| --- | --- |
| Why plain shells | A Terminal runs your own zsh, bash or PowerShell with your startup files, aliases and `PATH`. Oxide adds no launch flags, prompts or wrappers. |
| Running Claude Code and Codex side by side | Open as many Terminals as you need: `claude` in one, `codex` in another, a test watcher in a third. |
| Code and GitHub next to the shell | Open a file from the Files view to read or edit it in the Code workspace beside the Terminal; Issues and pull requests are in the right dock. |
| Terminal priority for shortcuts | When a Terminal has focus, `Ctrl+<letter>` and control keys like `Ctrl+C`, `Ctrl+D` and `Ctrl+R` go to the program, unless you rebind them in Settings. |

## `/guides/code-workspace-and-language-servers` *(outline)*

**Job**: developers browsing files, editing beside a Terminal and using on-demand language servers.

**Intro key sentence**: The Files view lists the folder your Terminal is in, and opening a file splits the centre between the Terminal and the Code workspace.

| Section heading | Key sentences |
| --- | --- |
| Browsing the Files view | The Files view is the lower part of the sidebar: the file tree of the folder the selected Terminal is in. It follows the shell when you `cd` and reloads when a command ends or a file changes on disk. |
| The split Terminal and Code workspace | Opening a file puts the Code workspace beside the Terminal, with a divider you can drag; `Mod+Shift+Enter` maximizes the focused half and restores it. |
| On-demand language servers | Oxide supports Rust, TypeScript/JavaScript, Python and C/C++. The first file of a language offers to download its language server, and nothing downloads until you press Install. |
| Shortcuts that stay out of the shell's way | Editor shortcuts such as save (`Mod+S`, or `Mod+Shift+S` for every file) act only in the Code workspace; with a Terminal focused, the keys go to the shell. |

## `/guides/github-issues-and-pull-requests` *(outline)*

**Job**: developers handling GitHub Issues, pull requests, CI checks and merges from the right dock.

**Intro key sentence**: The right dock holds two GitHub Surfaces, Issues and Pull request, and both reach GitHub through the GitHub CLI (`gh`).

| Section heading | Key sentences |
| --- | --- |
| Authenticating with the GitHub CLI | Install `gh` and run `gh auth login` once. Oxide uses that login for everything on GitHub, so there is no token to paste into Oxide. |
| Triaging Issues and sub-issues | Open Issues (`Mod+Shift+I`) to filter the Project's issues by label, assignee or state, read one with its sub-issues and timeline, comment on it, close it or file a new one. |
| Opening and reviewing pull requests | Open Pull request (`Mod+Shift+G`) to browse the open pull requests, or create one from the branch you're on. |
| Checks, reviewers and auto-merge | Watch the CI checks, see whether the pull request can merge, then merge it, or turn on auto-merge and let GitHub merge it when the checks pass. |

## `/guides/linux-packages-and-updates` *(outline)*

**Job**: people installing and updating Oxide on Linux across AppImage, `.deb` (APT) and `.rpm` (DNF) for x64 and arm64.

**Intro key sentence**: Oxide ships official Linux builds for x64 and arm64 as AppImage, `.deb` and `.rpm`, with signed APT and DNF repositories for updates.

| Section heading | Key sentences |
| --- | --- |
| Choose your package format | Pick the AppImage for a single portable file with In-app update, or the `.deb` or `.rpm` for a Package install that your package manager upgrades. |
| Signed APT repository (Debian, Ubuntu) | Add the Oxide repository key and source list once, then install and upgrade `oxide` through `apt` on x64 or arm64. |
| Signed DNF repository (Fedora, RHEL, openSUSE) | Add `/etc/yum.repos.d/oxide.repo` once and install `oxide` with `dnf`; `dnf` imports the repository key on first use and checks both packages and metadata. |
| Verifying downloads and requirements | Every release lists SHA-256 checksums and build-provenance attestations; Linux builds use native graphics and windowing libraries (Wayland or X11, Vulkan, `libxkbcommon` and `fontconfig`). |
