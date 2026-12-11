// The page registry: one entry per page, feeding metadata, the sitemap and
// llms.txt (Machine-readable layer #14, decision 10). Titles, H1s and
// descriptions of pages in the Copy deck (docs/spec/copy.md) are locked
// strings; a test compares them with the deck.

/** Production origin. Canonicals and absolute URLs are built from it. */
export const SITE_URL = "https://getoxide.dev";

/** Performance tier of a page (docs/spec/budgets.md, Budget classes). */
export type BudgetClass = "showcase" | "reading";

/** JSON-LD a page carries (Machine-readable layer #14, decision 5). */
export type StructuredDataType =
  "HomeGraph" | "WebPage" | "TechArticle" | "FAQPage";

/** Section of the site's /llms.txt a page is listed under. */
export type LlmsSection = "Docs" | "Guides" | "Pages" | "Optional";

export type Page = {
  /** URL path, no trailing slash. The 404 is `/404`. */
  path: string;
  h1: string;
  /** The full rendered `<title>`. */
  title: string;
  /** `null` only on pages that are not indexable. */
  description: string | null;
  budgetClass: BudgetClass;
  structuredData: StructuredDataType | null;
  indexable: boolean;
  llmsSection: LlmsSection | null;
};

export const PAGES = {
  home: {
    path: "/",
    h1: "Your terminal for agentic coding.",
    title: "Oxide: a desktop terminal app for your GitHub Projects",
    description:
      "Open a terminal in any folder and run whatever you want in it. Oxide groups terminals by repository and keeps its files, issues and pull requests nearby.",
    budgetClass: "showcase",
    structuredData: "HomeGraph",
    indexable: true,
    llmsSection: "Pages",
  },
  features: {
    path: "/features",
    h1: "Features",
    title: "Features: terminals, code and GitHub · Oxide",
    description:
      "Terminals grouped by the repository they're in, Command blocks, an editor beside the shell, and GitHub Issues and pull requests through your gh login.",
    budgetClass: "showcase",
    structuredData: "WebPage",
    indexable: true,
    llmsSection: "Pages",
  },
  guides: {
    path: "/guides",
    h1: "Guides",
    title: "Guides · Oxide",
    description:
      "Five guides to Oxide: Terminals and Projects, running agent CLIs, the Code workspace and language servers, GitHub issues and PRs, and Linux packages.",
    budgetClass: "reading",
    structuredData: "WebPage",
    indexable: true,
    llmsSection: "Guides",
  },
  guidesProjects: {
    path: "/guides/working-with-projects-and-terminals",
    h1: "Working with projects, terminals and command blocks",
    title: "Projects, terminals and command blocks · Oxide",
    description:
      "Open terminals from the New terminal picker, see how they group under Projects as you cd, read Command blocks and get your session back after a restart.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Guides",
  },
  guidesAgents: {
    path: "/guides/running-agents-in-oxide",
    h1: "Running Claude Code, Codex and any CLI in Oxide",
    title: "Running Claude Code and Codex in Oxide · Oxide",
    description:
      "Run Claude Code, Codex or any other CLI in Oxide's plain terminals with your own shell config, and see from the sidebar which one is waiting for you.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Guides",
  },
  guidesCode: {
    path: "/guides/code-workspace-and-language-servers",
    h1: "Editing code beside your terminals with on-demand LSPs",
    title: "Code workspace and language servers · Oxide",
    description:
      "Browse files in the sidebar, open them in the Code workspace beside your terminal, and install language servers for Rust, TypeScript, Python or C/C++.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Guides",
  },
  guidesGitHub: {
    path: "/guides/github-issues-and-pull-requests",
    h1: "From GitHub Issue to merged pull request in Oxide",
    title: "GitHub Issues and pull requests · Oxide",
    description:
      "Triage GitHub Issues with sub-issues and labels, open pull requests, watch CI checks, and merge or turn on auto-merge from the right dock in Oxide.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Guides",
  },
  guidesLinux: {
    path: "/guides/linux-packages-and-updates",
    h1: "Installing, verifying and updating Oxide on Linux",
    title: "Linux packages and updates · Oxide",
    description:
      "Install Oxide on Linux with AppImage, .deb or .rpm for x64 and arm64, configure the signed APT and DNF repositories and verify every download.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Guides",
  },
  docsQuickStart: {
    path: "/docs/quick-start",
    h1: "Quick start",
    title: "Quick start · Oxide",
    description:
      "Check what Oxide needs, open a Project, start as many plain terminals as you like, browse Files and open Issues or pull requests in four steps.",
    budgetClass: "reading",
    structuredData: "TechArticle",
    indexable: true,
    llmsSection: "Docs",
  },
  download: {
    path: "/download",
    h1: "Download Oxide",
    title: "Download · Oxide",
    description:
      "Download Oxide for macOS, Windows and Linux (x64 and arm64) from GitHub Releases, configure the signed APT or DNF repository, and verify the file.",
    budgetClass: "reading",
    structuredData: "WebPage",
    indexable: true,
    llmsSection: "Pages",
  },
  faq: {
    path: "/faq",
    h1: "Frequently asked questions",
    title: "FAQ · Oxide",
    description:
      "Answers about Oxide, the open-source desktop terminal app for GitHub Projects: what it is, running agent CLIs in it, supported platforms and privacy.",
    budgetClass: "reading",
    structuredData: "FAQPage",
    indexable: true,
    llmsSection: "Pages",
  },
  changelog: {
    path: "/changelog",
    h1: "Changelog",
    title: "Changelog · Oxide",
    description:
      "Every stable Oxide release, newest first: breaking changes, new features and fixes, with a link to the full release notes on GitHub for each version.",
    budgetClass: "reading",
    structuredData: "WebPage",
    indexable: true,
    // Machine-readable layer #14, decision 7: Changelog is under Optional.
    llmsSection: "Optional",
  },
  // Not in the Copy deck: build-written, approved by Lorenzo or Matteo in review.
  privacy: {
    path: "/privacy",
    h1: "Privacy",
    title: "Privacy · Oxide",
    description:
      "What the Oxide app and this website collect: no telemetry, no analytics, no cookies. Plus hosting on Cloudflare, log retention and your GDPR rights.",
    budgetClass: "reading",
    structuredData: "WebPage",
    indexable: true,
    llmsSection: "Pages",
  },
  legal: {
    path: "/legal",
    h1: "Legal notice",
    title: "Legal notice · Oxide",
    description:
      "Legal notice, terms of use, MIT software disclaimer, trademark notices and open-source font and icon licences for the Oxide website.",
    budgetClass: "reading",
    structuredData: "WebPage",
    indexable: true,
    llmsSection: "Pages",
  },
  notFound: {
    path: "/404",
    h1: "Page not found",
    title: "Page not found · Oxide",
    description: null,
    budgetClass: "reading",
    structuredData: null,
    indexable: false,
    llmsSection: null,
  },
} as const satisfies Record<string, Page>;

export type PageKey = keyof typeof PAGES;
