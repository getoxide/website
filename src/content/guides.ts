// Five practical guides (Copy deck, the guides' outlines). The headings, the
// intro key sentences and the meaning of each section's key sentences are the
// deck's; the running text around them is build-written and Lorenzo or Matteo
// approves it in review.
//
// Notation as in the Copy deck: `[label](target)` links, `code`, `**bold**`.
import type { Page } from "./pages";
import { PAGES } from "./pages";

export type GuideSection = {
  /** Published anchor of the section heading, stable once shipped. */
  id: string;
  /** The Copy deck's outline heading, verbatim. */
  heading: string;
  /** Build-written running text; the deck's key sentences come first. */
  body: string;
};

export type Guide = {
  /** The registry entry: the locked H1, title and description. */
  page: Page;
  /** A one-line summary for the /guides index (build-written). */
  summary: string;
  /** The deck's intro key sentence, rendered as the page lead. */
  intro: string;
  /** The outline sections, in the deck's order. */
  sections: GuideSection[];
  /** A closing paragraph after the outline. */
  closing?: string;
};

/** The /guides index: a lead, then one entry per guide. */
export const GUIDE_INDEX = {
  lead: "Walkthroughs that go further than the Quick start, one part of Oxide at a time.",
} as const;

/**
 * Every Markdown source of a guide, in the order the page renders them:
 * the intro, then each section's heading and body, then the closing.
 */
export function guideSources(guide: Guide): string[] {
  return [
    guide.intro,
    ...guide.sections.flatMap((section) => [section.heading, section.body]),
    ...(guide.closing ? [guide.closing] : []),
  ];
}

export const GUIDES: Guide[] = [
  {
    page: PAGES.guidesProjects,
    summary:
      "Open terminals, see how they group under projects, read command blocks and get your session back after a restart",
    intro:
      "In Oxide you open Terminals, not Projects: each Terminal joins the Project whose folder it's in, keeps its commands as Command blocks and comes back after a restart with Session restore.",
    sections: [
      {
        id: "opening-and-switching-projects",
        heading: "Opening Terminals and Projects",
        body: `Click New terminal at the top of the sidebar, or press \`Mod+N\`, and pick where the shell opens: your home folder or one of the Projects Oxide found on your disk.

\`Mod\` is \`⌘\` on macOS and \`Ctrl\` on Windows and Linux.

The picker lists Projects by most recent use and starts on the one you're in, so \`Mod+N\` then Enter opens another shell right where you are. Its last rows add a Project: an existing folder, a new one with \`git init\`, or a clone from a Git URL or from your GitHub repositories through \`gh\`. See [Terminals that follow their folder](/features#open-projects).`,
      },
      {
        id: "multiple-terminals-in-one-folder",
        heading: "Multiple Terminals in one folder",
        body: `A Project holds as many Terminals as you want, and \`Mod+Shift+T\` opens a new one next to the selected Terminal without going through the picker.

Step through them with \`Mod+PageUp\` and \`Mod+PageDown\`. Until you rename a Terminal (double-click its row), the row shows the program it's running, such as \`cargo\` or \`pnpm\`, and goes back to its own name when the shell is idle. A Project with two or more Terminals becomes a group you can fold. When you \`cd\` into another repository, the Terminal moves to that Project at the next prompt. See [Many terminals](/features#many-terminals).`,
      },
      {
        id: "command-blocks-and-exit-status",
        heading: "Command blocks and exit status",
        body: `Every command you run becomes a Command block: the command, its output, how long it took and its exit status, kept together.

The shell under the blocks is one persistent session, so \`cd\`, exported variables and history carry from one block to the next. Full-screen programs such as \`vim\`, \`htop\` or an agent CLI take over the Terminal the way they do in any other terminal. See [Command blocks](/features#command-blocks).`,
      },
      {
        id: "session-restore-across-restarts",
        heading: "Session restore across restarts",
        body: `Session restore is on by default: the next launch reopens your Terminals with their names, their folders and their last ten Command blocks.

The restored output sits above a "Restored session" line, with a new shell below it. Programs that were running are not restarted, so your dev server needs starting again. Each Project's Code workspace comes back with its open files. To stop restoring, turn Session restore off in Settings → Session; that also forgets the saved session.`,
      },
    ],
    closing:
      "Next: [Running Claude Code, Codex and any CLI in Oxide](/guides/running-agents-in-oxide).",
  },
  {
    page: PAGES.guidesAgents,
    summary:
      "Run Claude Code, Codex or any other CLI in plain shells and see from the sidebar which one needs you",
    intro:
      "Oxide doesn't know about agents. A Terminal is a plain shell, so you start `claude`, `codex` or any other CLI exactly as you would anywhere else.",
    sections: [
      {
        id: "why-plain-shells",
        heading: "Why plain shells",
        body: `A Terminal runs your own zsh, bash or PowerShell with your startup files, aliases and \`PATH\`. Oxide adds no launch flags, prompts or wrappers.

Oxide doesn't parse or rewrite what a program prints, so TUIs, colours and spinners look the way they do in your usual terminal. Each tool keeps its own login and its own billing, and Oxide itself [needs no account or API key](/faq#do-i-need-an-account-or-an-api-key). Switching to another Terminal or Project leaves every process running.`,
      },
      {
        id: "running-claude-code-and-codex-side-by-side",
        heading: "Running Claude Code and Codex side by side",
        body: `Open as many Terminals as you need: \`claude\` in one, \`codex\` in another, a test watcher in a third.

Oxide recognises common agent CLIs, aliases included, and puts the agent's icon and session name on the Terminal's row. A row also gets a status mark when there is something to report: working, needs input, done or failed. While you're reading one Terminal, the sidebar shows which agent has finished and which one is waiting for an answer. A mark clears once you look at that Terminal, and none of this changes how the shell behaves. See [Many terminals](/features#many-terminals).`,
      },
      {
        id: "code-and-github-next-to-the-shell",
        heading: "Code and GitHub next to the shell",
        body: `Open a file from the Files view to read or edit it in the Code workspace beside the Terminal; Issues and pull requests are in the right dock.

That's where you read the files an agent just changed while its session keeps running in the other half. When the branch is ready, open the [Pull requests](/features#pull-requests) Surface to create the pull request, watch the checks and merge.`,
      },
      {
        id: "terminal-priority-for-shortcuts",
        heading: "Terminal priority for shortcuts",
        body: `When a Terminal has focus, \`Ctrl+<letter>\` and control keys like \`Ctrl+C\`, \`Ctrl+D\` and \`Ctrl+R\` go to the program, unless you rebind them in Settings.

Pressing \`Ctrl+C\` twice to quit an agent, \`Ctrl+R\` for shell history and the usual readline bindings all work as expected. Oxide's own shortcuts are listed in Settings → Shortcuts.`,
      },
    ],
    closing:
      "Next: [Editing code beside your terminals with on-demand LSPs](/guides/code-workspace-and-language-servers).",
  },
  {
    page: PAGES.guidesCode,
    summary:
      "Browse files in the sidebar, edit them beside your terminal and install language servers when you need them",
    intro:
      "The Files view lists the folder your Terminal is in, and opening a file splits the centre between the Terminal and the Code workspace.",
    sections: [
      {
        id: "browsing-the-files-view",
        heading: "Browsing the Files view",
        body: `The Files view is the lower part of the sidebar: the file tree of the folder the selected Terminal is in. It follows the shell when you \`cd\` and reloads when a command ends or a file changes on disk.

Drag the divider above it to give it more room; a double-click goes back to half and half. \`Mod+Shift+E\` focuses it from the keyboard. A click previews a file, and a double-click or Enter opens it. Outside every Project you can copy a file's path or reveal it, but not open it in the editor. See [Files and Code workspace](/features#files).`,
      },
      {
        id: "the-split-terminal-and-code-workspace",
        heading: "The split Terminal and Code workspace",
        body: `Opening a file puts the Code workspace beside the Terminal, with a divider you can drag; \`Mod+Shift+Enter\` maximizes the focused half and restores it.

Keep your tests running on one side while you open the file from the stack trace on the other. Each Project has its own Code workspace, so switching Terminals or Projects keeps your tabs, unsaved changes and layout.`,
      },
      {
        id: "on-demand-language-servers",
        heading: "On-demand language servers",
        body: `Oxide supports Rust, TypeScript/JavaScript, Python and C/C++. The first file of a language offers to download its language server, and nothing downloads until you press Install.

Language servers run locally and there is no extension system. Once one is running you get diagnostics, hover and go to definition. The language button in the status bar switches a file's language mode and installs or restarts its server.`,
      },
      {
        id: "shortcuts-that-stay-out-of-the-shells-way",
        heading: "Shortcuts that stay out of the shell's way",
        body: `Editor shortcuts such as save (\`Mod+S\`, or \`Mod+Shift+S\` for every file) act only in the Code workspace; with a Terminal focused, the keys go to the shell.

On Windows and Linux, where \`Mod\` is \`Ctrl\`, that means \`Ctrl+S\` in a Terminal reaches the shell instead of saving a file. Every editor shortcut, from find (\`Mod+F\`) to go to symbol (\`Mod+Shift+O\`), is listed and can be rebound in Settings → Shortcuts.`,
      },
    ],
    closing:
      "Next: [From GitHub Issue to merged pull request in Oxide](/guides/github-issues-and-pull-requests).",
  },
  {
    page: PAGES.guidesGitHub,
    summary:
      "Triage issues, open and review pull requests, watch the checks and merge from the right dock",
    intro:
      "The right dock holds two GitHub Surfaces, Issues and Pull request, and both reach GitHub through the GitHub CLI (`gh`).",
    sections: [
      {
        id: "authenticating-with-the-github-cli",
        heading: "Authenticating with the GitHub CLI",
        body: `Install \`gh\` and run \`gh auth login\` once. Oxide uses that login for everything on GitHub, so there is no token to paste into Oxide.

Because every request goes through \`gh\`, Oxide can see and change exactly what your login can. Without \`gh\`, Terminals, files and the editor work as usual; only Issues and pull requests need it. See [Download Oxide](/download) for the requirements.`,
      },
      {
        id: "triaging-issues-and-sub-issues",
        heading: "Triaging Issues and sub-issues",
        body: `Open Issues (\`Mod+Shift+I\`) to filter the Project's issues by label, assignee or state, read one with its sub-issues and timeline, comment on it, close it or file a new one.

New issues use the repository's own templates from \`.github/ISSUE_TEMPLATE\`, YAML forms included. The issue stays open in the dock while you reproduce the bug in the Terminal next to it. See [Issues](/features#issues).`,
      },
      {
        id: "opening-and-reviewing-pull-requests",
        heading: "Opening and reviewing pull requests",
        body: `Open Pull request (\`Mod+Shift+G\`) to browse the open pull requests, or create one from the branch you're on.

Each pull request shows its head and base branches, how many lines and files it changes, its description, reviewers and checks. From there you can review, comment, mark a draft ready for review and update the branch. See [Pull requests](/features#pull-requests).`,
      },
      {
        id: "checks-reviewers-and-auto-merge",
        heading: "Checks, reviewers and auto-merge",
        body: `Watch the CI checks, see whether the pull request can merge, then merge it, or turn on auto-merge and let GitHub merge it when the checks pass.

The merge button offers the methods the repository allows and starts on the one you usually use. \`Mod+\\\` hides the right dock when you want the whole window for the Terminal and the editor.`,
      },
    ],
    closing:
      "On Linux? [Installing, verifying and updating Oxide on Linux](/guides/linux-packages-and-updates) covers the AppImage, `.deb` and `.rpm` builds.",
  },
  {
    page: PAGES.guidesLinux,
    summary:
      "AppImage, .deb or .rpm on x64 and arm64, the signed APT and DNF repositories, and checking what you downloaded",
    intro:
      "Oxide ships official Linux builds for x64 and arm64 as AppImage, `.deb` and `.rpm`, with signed APT and DNF repositories for updates.",
    sections: [
      {
        id: "choose-your-package-format",
        heading: "Choose your package format",
        body: `Pick the AppImage for a single portable file with In-app update, or the \`.deb\` or \`.rpm\` for a Package install that your package manager upgrades.

The AppImage checks for updates on its own and replaces itself in place, from the Update button in the titlebar or Settings → Updates. A \`.deb\` or \`.rpm\` never updates itself: Oxide shows the \`apt\` or \`dnf\` command to run when a new stable release is out.`,
      },
      {
        id: "signed-apt-repository",
        heading: "Signed APT repository (Debian, Ubuntu)",
        body: `Add the Oxide repository key and source list once, then install and upgrade \`oxide\` through \`apt\` on x64 or arm64.

\`\`\`sh
sudo install -d -m 0755 /usr/share/keyrings
curl -fsSL https://updates.getoxide.dev/apt/oxide-repository.gpg | sudo tee /usr/share/keyrings/oxide.gpg > /dev/null
echo "deb [signed-by=/usr/share/keyrings/oxide.gpg] https://updates.getoxide.dev/apt/ ./" | sudo tee /etc/apt/sources.list.d/oxide.list
sudo apt update && sudo apt install oxide
\`\`\`

Installing a stable \`.deb\` from [Download Oxide](/download) sets up this repository for you. It only serves stable releases; test pre-releases never appear there.`,
      },
      {
        id: "signed-dnf-repository",
        heading: "Signed DNF repository (Fedora, RHEL, openSUSE)",
        body: `Add \`/etc/yum.repos.d/oxide.repo\` once and install \`oxide\` with \`dnf\`; \`dnf\` imports the repository key on first use and checks both packages and metadata.

\`\`\`sh
sudo curl -fsSL -o /etc/yum.repos.d/oxide.repo https://updates.getoxide.dev/rpm/oxide.repo
sudo dnf install oxide
\`\`\`

The \`.repo\` file sets \`skip_if_unavailable=1\`, so an unreachable Oxide repository never blocks the rest of \`dnf\`. New releases arrive with \`sudo dnf upgrade\`.`,
      },
      {
        id: "verifying-downloads-and-requirements",
        heading: "Verifying downloads and requirements",
        body: `Every release lists SHA-256 checksums and build-provenance attestations; Linux builds use native graphics and windowing libraries (Wayland or X11, Vulkan, \`libxkbcommon\` and \`fontconfig\`).

Check a file with \`sha256sum\` against the release notes, or run \`gh attestation verify <file> --repo getoxide/oxide\`. Once it's installed, start with [Working with projects, terminals and command blocks](/guides/working-with-projects-and-terminals).`,
      },
    ],
    closing: "All three formats are on [Download Oxide](/download).",
  },
];
