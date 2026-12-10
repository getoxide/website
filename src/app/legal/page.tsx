import { AnchoredHeading } from "@/components/AnchoredHeading";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { SiteFrame } from "@/components/SiteFrame";
import { COPY, GITHUB_REPO_URL } from "@/content/copy";
import { PAGES } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { LICENCE_URL, readmeUrl } from "@/lib/oxide";
import ui from "@/styles/surfaces.module.css";

export const metadata = pageMetadata(PAGES.legal);

/**
 * `/legal`: legal notice, software & website terms of use ("AS IS"), trademark
 * disclaimers, and open-source font & icon licence attributions.
 */
export default function LegalPage() {
  const page = PAGES.legal;
  const { contactEmail, lastUpdated } = COPY.privacy;
  return (
    <SiteFrame page={page}>
      <div className={ui.wide}>
        <PageHeader
          title={page.h1}
          lead="Maintainers, terms of use, trademark disclaimers and open-source licences for this website."
          path={page.path}
          width="wide"
        />

        <div className={ui.rows}>
          <section className={ui.row} aria-labelledby="maintainers">
            <div>
              <AnchoredHeading
                id="maintainers"
                label={COPY.anchorLabel("Maintainers and contact")}
              >
                Maintainers and contact
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                This website (<code>getoxide.dev</code>) is published by{" "}
                <strong>Lorenzo Cavallini</strong> and{" "}
                <strong>Matteo Benassi</strong> (Italy) as a free,
                non-commercial open-source software effort.
              </p>
              <p>
                Contact: <a href={`mailto:${contactEmail}`}>{contactEmail}</a> ·
                Source repository:{" "}
                <a href={GITHUB_REPO_URL}>github.com/getoxide/oxide</a>. For
                data protection and cookie information, see the{" "}
                <a href="/privacy">Privacy &amp; Cookies policy</a>.
              </p>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="terms">
            <div>
              <AnchoredHeading
                id="terms"
                label={COPY.anchorLabel("Terms of use and software disclaimer")}
              >
                Terms of use and software disclaimer
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                The Oxide desktop application is open-source software licensed
                under the <a href={LICENCE_URL}>MIT License</a>. Both this
                website and every downloadable build, installer, APT/DNF
                repository configuration or shell command published on it are
                provided <strong>&ldquo;AS IS&rdquo;</strong>, without warranty
                of any kind, express or implied, including warranties of
                merchantability, fitness for a particular purpose and
                non-infringement.
              </p>
              <p>
                Where desktop installers are currently unsigned or unnotarized,
                you are responsible for verifying their integrity before running
                them using the published SHA-256 checksums and build provenance
                attestations (
                <a href={readmeUrl("verifying-a-download")}>
                  verification steps
                </a>
                ).
              </p>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="trademarks">
            <div>
              <AnchoredHeading
                id="trademarks"
                label={COPY.anchorLabel("External links and trademarks")}
              >
                External links and trademarks
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                This website links to third-party resources (such as GitHub and
                documentation pages) solely for convenience. The maintainers
                have no control over and accept no liability for the content or
                availability of external websites.
              </p>
              <p>
                <strong>
                  Oxide is not affiliated with Oxide Computer Company.
                </strong>{" "}
                All third-party product names, operating systems, logos and
                brands mentioned on this site (including Apple, macOS, Apple
                Silicon, Microsoft, Windows, Linux, GitHub, Claude Code, Codex,
                Warp, Debian, Ubuntu, Fedora, RHEL and openSUSE) are trademarks
                or registered trademarks of their respective owners and are used
                solely for identification.
              </p>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="licences">
            <div>
              <AnchoredHeading
                id="licences"
                label={COPY.anchorLabel("Open-source font and icon licences")}
              >
                Open-source font and icon licences
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                This website self-hosts its web fonts and inlines its icons at
                build time under their respective open-source licences:
              </p>
              <ul>
                <li>
                  <strong>Space Grotesk</strong> — by Florian Karsten and
                  contributors, licensed under SIL Open Font License 1.1 (
                  <a href="/licenses/OFL-space-grotesk.txt">
                    full licence and copyright notice
                  </a>
                  ).
                </li>
                <li>
                  <strong>Inter</strong> — by Rasmus Andersson and contributors,
                  licensed under SIL Open Font License 1.1 (
                  <a href="/licenses/OFL-inter.txt">
                    full licence and copyright notice
                  </a>
                  ).
                </li>
                <li>
                  <strong>JetBrains Mono</strong> — by JetBrains s.r.o. and
                  contributors, licensed under SIL Open Font License 1.1 (
                  <a href="/licenses/OFL-jetbrains-mono.txt">
                    full licence and copyright notice
                  </a>
                  ).
                </li>
                <li>
                  <strong>Primer Octicons</strong> — Copyright GitHub, Inc.,
                  licensed under the MIT License.
                </li>
              </ul>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="law">
            <div>
              <AnchoredHeading
                id="law"
                label={COPY.anchorLabel("Governing law")}
              >
                Governing law
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                This legal notice and any dispute arising from use of this
                website are governed by Italian law and applicable European
                Union law, without prejudice to mandatory protections afforded
                to visitors under the law of their country of residence.
              </p>
              <p>Last updated: {lastUpdated}.</p>
            </Prose>
          </section>
        </div>
      </div>
    </SiteFrame>
  );
}
