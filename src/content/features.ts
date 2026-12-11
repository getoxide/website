// `/features`: the feature-name contract (Copy deck, `/features` → The
// feature-name contract). One entry per README Features lead-in, no more, no
// fewer. `leadIn`, `heading`, `anchor` and `keySentences` are the deck's;
// `detail` and `caption` are build-written running text and captions, drafts
// Lorenzo or Matteo approves in review. Product facts stay in the Snapshot: nothing
// here restates a version, a platform or a definition.
//
// Notation as in the Copy deck: `[label](target)` links, `code`.

export type FeatureLink = { label: string; href: string };

export type Feature = {
  /** The contract key: the README lead-in, as the deck writes it. */
  leadIn: string;
  heading: string;
  /** Published and stable: never renamed without a redirect. */
  anchor: string;
  /** Locked in meaning; the deck's sentences, verbatim. */
  keySentences: string[];
  /** Build-written running text. */
  detail: string;
  /** Shown under the capture when the slot has one. */
  caption: string;
  /** What the capture shows, for the `alt` of its image or video. */
  captureAlt: string;
  /** A guide this section links. */
  guide?: FeatureLink & { lead: string };
  /** A sentence pointing at another section, kept only if it renders. */
  see?: { anchor: string; sentence: string };
};

export type FeatureGroup = {
  heading: string;
  /** The group key sentence. */
  sentence: string;
  features: Feature[];
};

export const PENDING_UPSTREAM: string[] = [];

/** The capture slot of a feature section: `assets/captures/<slot>.png`. */
export const featureSlot = (anchor: string) => `feature-${anchor}`;

export const FEATURES_INTRO = {
  /** Copy deck: locked in meaning. */
  keySentence:
    "Oxide is a terminal first. The editor, the file tree and the GitHub tools all follow the Terminal you have selected and the Project it's in.",
  /** Build-written running text under the key sentence. */
  detail:
    "It's a native Rust app built on GPUI, with no webview. A Terminal is your own shell and Oxide doesn't interpret it, so `claude`, `codex`, a dev server or a test runner behaves exactly as it would anywhere else. Around it, Oxide adds Command blocks, the Files view, the Code workspace and two GitHub Surfaces.",
};

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    heading: "Projects and plain terminals",
    sentence:
      "Open as many shells as you like, anywhere. The ones inside a repository are grouped under its Project.",
    features: [
      {
        leadIn: "Terminals that follow their folder.",
        heading: "Terminals that follow their folder",
        anchor: "open-projects",
        keySentences: [
          "The sidebar lists your Terminals, each under the Project whose folder it's in.",
          "`cd` into another repository and the Terminal moves to that Project.",
        ],
        detail:
          "New terminal (`Mod+N`) asks where to open the shell: your home folder, a Project Oxide already knows, or a new one from an existing folder, `git init` or a clone from GitHub. A Project with two or more Terminals becomes a group you can fold, and it leaves the sidebar when its last Terminal closes.",
        caption:
          "New terminal asks where to open the shell: Home, a known Project, or a new one.",
        captureAlt:
          "Oxide's New Terminal picker over the sidebar, listing Home, two Projects and the options to add, create or clone one",
      },
      {
        leadIn: "Many terminals.",
        heading: "Many terminals",
        anchor: "many-terminals",
        keySentences: [
          "Run a dev server, an agent CLI and a test watcher side by side.",
          "The selected Terminal fills the centre; switching keeps each one's scrollback, working directory and running process.",
        ],
        detail:
          "Until you rename it, a Terminal's row shows the program it's running. Agent CLIs such as Claude Code get their icon and session name, and a status mark tells you when a command is working, needs input, has finished or has failed.",
        caption:
          "Three Terminals under the oxide Project and one under website, with the Files view below.",
        captureAlt:
          "Oxide's sidebar with claude, cargo watch and tests under the oxide Project and pnpm dev under website, the selected Terminal in the centre",
        guide: {
          lead: "Guide:",
          label: "Running Claude Code, Codex and any CLI in Oxide",
          href: "/guides/running-agents-in-oxide",
        },
      },
      {
        leadIn: "Command blocks.",
        heading: "Command blocks",
        anchor: "command-blocks",
        keySentences: [
          "Each command is kept together with its output, its duration and its exit status.",
          "The shell session persists, so `cd` and variables carry into the next block.",
        ],
        detail:
          'With Session restore on, the last ten blocks of every Terminal come back after a restart, above a "Restored session" line.',
        caption:
          "Command blocks from the last session, each with its duration, above the Restored session line.",
        captureAlt:
          "An Oxide Terminal with Command blocks for git status, cargo clippy, cargo nextest and claude, each with its duration, above a Restored session line",
      },
    ],
  },
  {
    heading: "GitHub at hand",
    sentence:
      "The right dock has the Project's issues and pull requests, through your own `gh` login. Its files and an editor are next to the Terminal.",
    features: [
      {
        leadIn: "Issues.",
        heading: "Issues",
        anchor: "issues",
        keySentences: [
          "List, read and create GitHub Issues for the Project through the GitHub CLI, with labels, sub-issues and the Activity Timeline.",
        ],
        detail:
          "New issues follow the repository's own templates, YAML forms included. Comment, react, close and reopen without switching to the browser.",
        caption:
          "An issue open in the right dock, next to the Terminal that's working on it.",
        captureAlt:
          "Oxide's Issues Surface in the right dock showing an open issue with its description and a Close as completed button",
      },
      {
        leadIn: "Pull requests.",
        heading: "Pull requests",
        anchor: "pull-requests",
        keySentences: [
          "List, read, create, review and merge pull requests, or turn on auto-merge while checks run.",
        ],
        detail:
          "Each pull request shows its branches, diff stats, checks, reviewers and labels. The merge button offers the methods the repository allows.",
        caption:
          "A pull request with checks still running and Merge when ready, which turns on auto-merge.",
        captureAlt:
          "Oxide's Pull request Surface showing a branch into main, +298 −31 in 5 files, running checks, a reviewer and a Merge when ready button",
      },
      {
        leadIn: "Files.",
        heading: "Files and Code workspace",
        anchor: "files",
        keySentences: [
          "The lower part of the sidebar lists the folder the selected Terminal is in and follows it as you `cd`.",
          "Open a file and the Code workspace takes half of the centre, beside the Terminal.",
        ],
        detail:
          "The editor is native, with tree-sitter highlighting. Language servers for Rust, TypeScript/JavaScript, Python and C/C++ download the first time you open a file in that language, and only after you press Install.",
        caption:
          "Cargo.toml open in the Code workspace, with the Terminal's output on the left.",
        captureAlt:
          "Oxide with the Files view in the sidebar, the Terminal on the left of the centre and Cargo.toml open in the Code workspace on the right",
      },
    ],
  },
];
