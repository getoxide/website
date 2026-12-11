// Site-owned strings. H1s, titles and descriptions live in the PAGES registry.
// Locked strings come verbatim from the Copy deck (docs/spec/copy.md).

export const GITHUB_REPO_URL = "https://github.com/getoxide/oxide";

export type Link = { label: string; href: string };

export const COPY = {
  skipLink: "Skip to content",

  /** Accessible name of a heading's anchor link (build-written). */
  anchorLabel: (heading: string) => `Link to ${heading}`,

  /**
   * Site header. Labels and targets from Page inventory (#9), Header; the
   * logo's alt text, the GitHub link's name and "Menu" are build-written.
   */
  header: {
    logoAlt: "Oxide",
    links: [
      { label: "Features", href: "/features" },
      { label: "Docs", href: "/docs/quick-start" },
      { label: "Guides", href: "/guides" },
      { label: "Changelog", href: "/changelog" },
    ] satisfies Link[],
    github: { label: "GitHub", href: GITHUB_REPO_URL },
    download: { label: "Download", href: "/download" },
    menu: "Menu",
  },

  /**
   * Site footer: columns, trust line and disclaimers. The canonical definition
   * block joins it with the content snapshot (#32).
   */
  footer: {
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "/features" },
          { label: "Download", href: "/download" },
          { label: "Changelog", href: "/changelog" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        heading: "Docs & Guides",
        links: [
          { label: "Quick start", href: "/docs/quick-start" },
          { label: "Guides", href: "/guides" },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "GitHub", href: GITHUB_REPO_URL },
          { label: "Releases", href: `${GITHUB_REPO_URL}/releases` },
          { label: "llms.txt", href: "/llms.txt" },
        ],
      },
    ] satisfies { heading: string; links: Link[] }[],
    trustLine: "Free and open source (MIT) · No account · No telemetry",
    repo: { label: "getoxide/oxide", href: GITHUB_REPO_URL },
    notAffiliated: "Not affiliated with Oxide Computer Company",
    madeBy: {
      lead: "Made by",
      and: "and",
      authors: [
        { label: "Lorenzo Cavallini", href: "https://cavallinilorenzo.com" },
        { label: "Matteo Benassi", href: "https://benassimatteo.dev" },
      ] satisfies Link[],
    },
    privacy: { label: "Privacy", href: "/privacy" },
    cookies: { label: "Cookies", href: "/privacy#cookies" },
    legal: { label: "Legal", href: "/legal" },
    licence: "Licence",
  },

  /**
   * `/docs/*`. Sub-nav labels from the Design system (Prose); the leads, the
   * section headings and the anchor-link names are build-written drafts
   * Lorenzo or Matteo approves in review. Everything else on these pages is derived.
   */
  docs: {
    quickStart: {
      lead: "What you need installed, then four steps from the first launch to a terminal in your Project.",
      requirements: "Requirements",
      steps: "Steps",
    },
  },

  /**
   * `/changelog`. The group names, the per-version link and the maintenance
   * line come from Content #12 (Changelog); the empty-state line, the
   * older-releases line and the anchor-link name are build-written, drafts
   * Lorenzo or Matteo approves in review.
   */
  changelog: {
    groups: {
      breaking: "Breaking changes",
      features: "Features",
      fixes: "Fixes",
    },
    fullNotes: "Full release notes on GitHub",
    maintenance: "Maintenance release: dependency and documentation updates.",
    anchorLabel: (version: string) => `Link to version ${version}`,
    older: {
      before: "Older releases are on",
      link: "GitHub Releases",
      after: ".",
    },
    empty: {
      before: "No stable release yet. New versions will be listed here and on",
      link: "GitHub Releases",
      after: ".",
    },
  },

  /** Copy deck, Home → Hero (locked). */
  hero: {
    /** Locked buttons; the primary reads "Get Oxide" while the state is `none`. */
    download: "Download Oxide",
    getOxide: "Get Oxide",
    github: "View on GitHub",
    /** The platform line is `⟨platforms⟩ · Pre-release` (locked). */
    platformSuffix: "Pre-release",
  },

  /**
   * Copy deck, Home → Proof points (locked). The heading and the four steps
   * are the deck's; "Learn more about ⟨heading⟩" is the link's accessible
   * name (build-written, as the deck specifies it).
   */
  proofPath: {
    heading: "From Project to pull request",
    learnMore: "Learn more",
    steps: [
      {
        heading: "Projects",
        sentence:
          "Open a Terminal in any folder. If the folder is inside a Git repository, it joins that Project in the sidebar and follows you when you `cd`.",
        href: "/features#open-projects",
        icon: "repo",
      },
      {
        heading: "Terminals",
        sentence:
          "Run a dev server, an agent CLI and a test watcher side by side. Each Terminal is your own shell, and switching between them leaves every process running.",
        href: "/features#many-terminals",
        icon: "terminal",
      },
      {
        heading: "Code",
        sentence:
          "The sidebar lists the files of the folder you're in. Open one and it appears in an editor beside the Terminal, with language servers when you want them.",
        href: "/features#files",
        icon: "code",
      },
      {
        heading: "GitHub",
        sentence:
          "List and file issues, open and review pull requests, watch CI and merge, all through your own `gh` login.",
        href: "/features#pull-requests",
        icon: "git-pull-request",
      },
    ],
  },

  /**
   * Copy deck, Home → Performance (the statement) and `/features` →
   * Performance (the measured figures; the deck says how they were measured).
   */
  performance: {
    home: {
      heading: "Fast to open, light on memory",
      sentence:
        "Oxide is written in Rust and draws its window on the GPU with GPUI.",
      figures: [
        { value: "0.27 s", label: "Launch to window" },
        { value: "78 MB", label: "Memory in use" },
      ],
    },
    features: {
      heading: "Performance",
      sentence:
        "There's no browser engine inside Oxide, so it opens fast and stays small. These are hand measurements on one machine, not a benchmark suite.",
      figures: [
        {
          value: "78 MB",
          label: "Memory with the window open",
          detail:
            "The whole app's footprint, as Activity Monitor reports it, after a fresh launch.",
        },
        {
          value: "0.27 s",
          label: "From launch to a window on screen",
          detail: "The median of ten warm launches.",
        },
      ],
      note: "Measured on an Apple M1 with 16 GB of memory, running Oxide 1.0.4 with a fresh profile. Memory is the app's footprint 12 s after launch, the median of 5 launches.",
    },
  },

  /**
   * `/download`, Copy deck → `/download` (locked). Strings keep the deck's
   * notation: `[label](README#anchor)` links to the README at the pinned ref,
   * `` `x` `` is code and `**x**` is bold; `<DeckText>` renders them.
   */
  download: {
    requirements: {
      heading: "What Oxide needs",
      sentence:
        "`git` is required. The GitHub CLI (`gh`, logged in) is optional; Issues and pull requests need it. Anything you run in a Terminal, such as Claude Code or Codex, uses its own install and login.",
    },
    buttons: {
      macos: "Download for macOS",
      windows: "Download for Windows",
      linux: "Download for Linux",
      followGithub: "Follow on GitHub",
      buildFromSource: "Build from source",
      /** Sublabel parts before the size token. */
      sublabel: {
        macos: "Apple Silicon · .dmg",
        windows: "x64 · installer",
        linux: "x64 · AppImage",
      },
    },
    lines: {
      stable: (version: string, date: string) =>
        `Version ${version} · ${date} · [Release notes](/changelog)`,
      prerelease: (version: string) =>
        `Test pre-release ${version}: it never reaches the in-app updater or the APT and DNF repositories. [Build from source](README#build-from-source) for the latest code.`,
      none: "No release yet. Oxide is pre-release software; follow the repository to hear about the first one.",
    },
    repos: {
      heading: "Linux package repositories",
      lead: "For `.deb` and `.rpm` installs on x64 and arm64, add the signed APT or DNF repository once and upgrade through your package manager:",
      aptTitle: "APT (Debian, Ubuntu)",
      aptCode: [
        "sudo install -d -m 0755 /usr/share/keyrings",
        "curl -fsSL https://updates.getoxide.dev/apt/oxide-repository.gpg | sudo tee /usr/share/keyrings/oxide.gpg > /dev/null",
        'echo "deb [signed-by=/usr/share/keyrings/oxide.gpg] https://updates.getoxide.dev/apt/ ./" | sudo tee /etc/apt/sources.list.d/oxide.list',
        "sudo apt update && sudo apt install oxide",
      ].join("\n"),
      dnfTitle: "DNF (Fedora, RHEL, openSUSE)",
      dnfCode: [
        "sudo curl -fsSL -o /etc/yum.repos.d/oxide.repo https://updates.getoxide.dev/rpm/oxide.repo",
        "sudo dnf install oxide",
      ].join("\n"),
    },
    /** Under the buttons. */
    signing: {
      macos:
        "macOS blocks the first launch because the build isn't notarized yet. Open it once, then choose **Open Anyway** in System Settings → Privacy & Security. [Full steps](README#opening-an-unsigned-build)",
      windows:
        "SmartScreen may warn on first run. Choose **More info → Run anyway** after verifying the file. [Full steps](README#opening-an-unsigned-build)",
      linux:
        "The `.rpm` is signed with the Oxide repository key and the `.deb` is covered by the signed APT `InRelease`; the AppImage is unsigned. Oxide needs Wayland or X11, Vulkan, `libxkbcommon` and `fontconfig`. [Full steps](README#opening-an-unsigned-build)",
      verify:
        "[Verify your download](README#verifying-a-download) with SHA-256 checksums and the build attestation.",
    },
    /** Hand-written exception to the Copy deck's rule 5. */
    unsupported:
      "Intel Macs aren't packaged yet. [Build from source](README#build-from-source).",
    /** Build-written: the H2 over the page FAQ, a draft for Lorenzo or Matteo. */
    faqHeading: "Questions",
    faq: [
      {
        id: "macos-cant-be-opened",
        question: "Why does macOS say Oxide can't be opened?",
        answer:
          "Oxide's macOS builds aren't notarized by Apple yet, so Gatekeeper stops the first launch. Open the app once, then go to System Settings → Privacy & Security and choose Open Anyway. You only do this once; updates installed through Oxide are unaffected. [Full steps](README#opening-an-unsigned-build).",
      },
      {
        id: "verify-download",
        question: "How do I check that the download is genuine?",
        answer:
          "Every release lists SHA-256 checksums in its release notes and ships a build-provenance attestation that ties each file to the workflow run and commit that built it. Check the hash, or run `gh attestation verify` on the file. [Commands for every platform](README#verifying-a-download).",
      },
      {
        id: "linux-packages",
        question: "How do Linux packages and updates work?",
        answer:
          "Linux builds ship as AppImage, `.deb` and `.rpm` for both x64 and arm64. The AppImage uses In-app update, while a Package install updates through the signed APT and DNF repositories. [Linux installation guide](/guides/linux-packages-and-updates).",
      },
      {
        id: "updates",
        question: "How do I stay up to date?",
        answer:
          "On macOS, Windows and the Linux AppImage, Oxide checks for updates on its own; install them from the Update button in the titlebar or from Settings → Updates. Test pre-releases never reach the stable APT and DNF repositories. New versions and what changed are on the [changelog](/changelog). [How updates work](README#updates).",
      },
    ],
  },

  /**
   * Copy deck, Closing CTA block (locked): on every page except `/download`.
   * The primary reads "Get Oxide" while the Release state is `none`.
   */
  closingCta: {
    heading: "Try it on the repo you're working on.",
    sentence:
      "Download Oxide, open a terminal in that folder and run what you'd run anyway. It's free and open source.",
    download: "Download Oxide",
    getOxide: "Get Oxide",
    github: "View on GitHub",
  },

  /** Copy deck, 404 (locked). */
  notFound: {
    sentence:
      "There's nothing at this address. We don't move pages without a redirect, so if a link sent you here, it's a bug and we'd like to hear about it.",
    links: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs/quick-start" },
      { label: "Report a broken link", href: `${GITHUB_REPO_URL}/issues/new` },
    ],
  },

  /**
   * `/privacy` (GDPR Art. 13 & Cookie Policy, Art. 122 Italian Privacy Code).
   * Zero cookies, zero analytics, zero third-party scripts; only Cloudflare
   * infrastructure logs are processed to serve static assets.
   */
  privacy: {
    lead: "What the Oxide app and this website process, why, and how to exercise your GDPR rights.",
    lastUpdated: "December 10, 2026",
    contactEmail: "privacy@getoxide.dev",
    app: {
      heading: "The Oxide app",
      sentence: "The Oxide app has no telemetry.",
      readmeLead: "Where your code and GitHub requests go is answered in the",
      readmeLink: "Oxide README's FAQ",
      details:
        "Automatic update checks contact updates.getoxide.dev and dl.getoxide.dev to look up and download releases. Optional language servers are downloaded only when you explicitly install them, and GitHub features use your own logged-in gh CLI.",
    },
    site: {
      heading: "This website",
      paragraphs: [
        "This website is a static site served through Cloudflare Workers. It uses no analytics scripts, sets no HTTP cookies, and makes zero requests to third-party domains when you load a page.",
        "Fonts, icons and images are self-hosted on this site. Downloadable installers are hosted on dl.getoxide.dev (Cloudflare R2) and mirrored on GitHub Releases.",
        "Technical network metadata (such as your IP address and requested path) is processed transiently by Cloudflare strictly to deliver static pages, prevent abuse and maintain security.",
      ],
    },
  },
} as const;
