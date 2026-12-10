import { AnchoredHeading } from "@/components/AnchoredHeading";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { SiteFrame } from "@/components/SiteFrame";
import { COPY } from "@/content/copy";
import { PAGES } from "@/content/pages";
import { CONSENT_KEY } from "@/lib/consent";
import { PAUSED_KEY } from "@/lib/hero-shader";
import { pageMetadata } from "@/lib/metadata";
import { readmeUrl } from "@/lib/oxide";
import ui from "@/styles/surfaces.module.css";
import styles from "./privacy.module.css";

export const metadata = pageMetadata(PAGES.privacy);

/**
 * `/privacy`: overview panels (the app and the site), followed by the full
 * GDPR Art. 13 notice and Cookie / Local Storage Policy (Art. 122 Italian
 * Privacy Code & Garante Guidelines of 10 June 2021).
 */
export default function PrivacyPage() {
  const { lead, app, site, contactEmail, lastUpdated } = COPY.privacy;
  const page = PAGES.privacy;
  return (
    <SiteFrame page={page}>
      <div className={ui.wide}>
        <PageHeader title={page.h1} lead={lead} path={page.path} width="wide" />

        <div className={styles.grid}>
          <section
            className={`${ui.panel} ${styles.section}`}
            aria-labelledby="app"
          >
            <span className={ui.badge}>
              <Icon name="device-desktop" />
            </span>
            <h2 id="app">{app.heading}</h2>
            <p>
              {app.sentence} {app.readmeLead}{" "}
              <a href={readmeUrl("faq")}>{app.readmeLink}</a>.
            </p>
            <p>{app.details}</p>
          </section>
          <section
            className={`${ui.panel} ${styles.section}`}
            aria-labelledby="site"
          >
            <span className={ui.badge}>
              <Icon name="globe" />
            </span>
            <h2 id="site">{site.heading}</h2>
            {site.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        </div>

        <div className={ui.rows}>
          <section className={ui.row} aria-labelledby="controllers">
            <div>
              <AnchoredHeading
                id="controllers"
                label={COPY.anchorLabel("Data controllers")}
              >
                Data controllers
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                Under Articles 13 and 26 of Regulation (EU) 2016/679 (GDPR), the
                joint data controllers for this website (
                <code>getoxide.dev</code>) are{" "}
                <strong>Lorenzo Cavallini</strong> and{" "}
                <strong>Matteo Benassi</strong>, based in Italy, acting as
                independent maintainers of the non-commercial open-source Oxide
                software.
              </p>
              <p>
                For any question or to exercise your privacy rights, contact us
                at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. A
                postal address for formal legal correspondence is available on
                request via email. No Data Protection Officer (DPO) is appointed
                as the thresholds of Article 37 GDPR do not apply.
              </p>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="purposes">
            <div>
              <AnchoredHeading
                id="purposes"
                label={COPY.anchorLabel("Purposes and legal bases")}
              >
                Purposes and legal bases
              </AnchoredHeading>
            </div>
            <Prose>
              <ul>
                <li>
                  <strong>Website delivery, security and downloads:</strong>{" "}
                  When you visit <code>getoxide.dev</code> or download releases
                  from <code>dl.getoxide.dev</code> and{" "}
                  <code>updates.getoxide.dev</code>, our hosting provider
                  processes technical network metadata (IP address, timestamp,
                  requested path, HTTP status, user agent and referrer) to
                  deliver static assets, prevent abuse and protect against DDoS
                  attacks. <strong>Legal basis:</strong> legitimate interest
                  (Art. 6(1)(f) GDPR) in operating a secure and reliable
                  website.
                </li>
                <li>
                  <strong>
                    Optional cookieless website analytics (GoatCounter):
                  </strong>{" "}
                  Only if you explicitly click <strong>Accept analytics</strong>{" "}
                  in the consent banner, this site loads GoatCounter to count
                  aggregate page views and four outbound button clicks (
                  <code>download-macos-arm</code>, <code>download-windows</code>
                  , <code>download-linux</code>, <code>github-cta</code>).
                  GoatCounter hashes your IP address and user agent with a
                  rotating daily salt transiently in memory to deduplicate
                  visits and discards the raw IP address; it sets no cookies and
                  stores no persistent visitor ID. <strong>Legal basis:</strong>{" "}
                  consent (Art. 6(1)(a) GDPR), which you may refuse or withdraw
                  at any time without affecting site access.
                </li>
                <li>
                  <strong>No accounts, forms or profiling:</strong> This website
                  contains no user accounts, contact forms, newsletters or
                  advertising trackers, and carries out no profiling or
                  automated decision-making (Art. 22 GDPR).
                </li>
              </ul>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="recipients">
            <div>
              <AnchoredHeading
                id="recipients"
                label={COPY.anchorLabel(
                  "Processors and international transfers",
                )}
              >
                Processors and international transfers
              </AnchoredHeading>
            </div>
            <Prose>
              <ul>
                <li>
                  <strong>Cloudflare, Inc.</strong> (San Francisco, CA, USA) —
                  acts as Data Processor under Article 28 GDPR (Cloudflare
                  Standard Data Processing Addendum) to host static assets via
                  Cloudflare Workers, distribute releases via Cloudflare R2 (
                  <code>dl.getoxide.dev</code>,{" "}
                  <code>updates.getoxide.dev</code>) and provide CDN and
                  security protection. Transfers to the United States rely on
                  Cloudflare&apos;s certification under the{" "}
                  <strong>EU–U.S. Data Privacy Framework (DPF)</strong> (Art. 45
                  GDPR) and the European Commission&apos;s{" "}
                  <strong>Standard Contractual Clauses (SCCs)</strong> (Art.
                  46(2)(c) GDPR).
                </li>
                <li>
                  <strong>GoatCounter</strong> (Martin Tournoij / Arp242) — acts
                  as Data Processor for optional aggregate analytics, contacted{" "}
                  <strong>exclusively after your opt-in consent</strong>.
                </li>
                <li>
                  <strong>External links (independent controllers):</strong>{" "}
                  Outbound links to GitHub (
                  <a href="https://github.com/getoxide/oxide">
                    github.com/getoxide/oxide
                  </a>
                  ) and the maintainers&apos; personal websites are visited only
                  when you click them and are governed by those sites&apos; own
                  privacy notices.
                </li>
              </ul>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="retention">
            <div>
              <AnchoredHeading
                id="retention"
                label={COPY.anchorLabel("Retention periods")}
              >
                Retention periods
              </AnchoredHeading>
            </div>
            <Prose>
              <ul>
                <li>
                  <strong>Hosting and security logs:</strong> Processed
                  transiently by Cloudflare according to its operational
                  security retention windows (typically hours to a few days).
                  The controllers maintain no separate long-term server log
                  archive.
                </li>
                <li>
                  <strong>GoatCounter analytics (if consented):</strong>{" "}
                  In-memory session deduplication hashes are discarded within
                  hours; resulting aggregate counts contain no personal data.
                </li>
                <li>
                  <strong>Browser storage preferences:</strong> See the{" "}
                  <a href="#cookies">Cookies and local storage</a> section
                  below.
                </li>
              </ul>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="rights">
            <div>
              <AnchoredHeading
                id="rights"
                label={COPY.anchorLabel(
                  "Your GDPR rights and supervisory authority",
                )}
              >
                Your GDPR rights and supervisory authority
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                Under Articles 15–22 GDPR you have the right to request access
                to your personal data, rectification, erasure, restriction of
                processing, data portability (where applicable), and to object
                to processing based on legitimate interest (Art. 21 GDPR). Where
                processing relies on consent, you may withdraw consent at any
                time (Art. 7(3) GDPR) without affecting the lawfulness of prior
                processing.
              </p>
              <p>
                Providing technical connection data is necessary to load the
                website; granting analytics consent is entirely optional and
                declining has no impact on browsing or downloading Oxide. To
                exercise any right, email{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
              <p>
                You also have the right to lodge a complaint with a supervisory
                authority (Art. 77 GDPR), in particular the Italian Data
                Protection Authority —{" "}
                <strong>Garante per la protezione dei dati personali</strong>{" "}
                (Piazza Venezia 11, 00187 Roma, Italy —{" "}
                <a href="https://www.garanteprivacy.it">garanteprivacy.it</a>) —
                or the authority in the EU Member State where you reside or
                work.
              </p>
            </Prose>
          </section>

          <section className={ui.row} aria-labelledby="cookies">
            <div>
              <AnchoredHeading
                id="cookies"
                label={COPY.anchorLabel("Cookies and local storage policy")}
              >
                Cookies and local storage policy
              </AnchoredHeading>
            </div>
            <Prose>
              <p>
                In accordance with Article 122 of the Italian Privacy Code
                (D.Lgs. 196/2003), Directive 2002/58/EC (ePrivacy), and the
                Italian Garante&apos;s Guidelines on cookies and other tracking
                tools of 10 June 2021, this website sets{" "}
                <strong>zero HTTP cookies</strong> (neither first-party nor
                third-party).
              </p>
              <p>
                Two strictly necessary first-party entries may be stored in your
                browser&apos;s <code>localStorage</code> solely to remember
                explicit choices you make on this site:
              </p>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Category</th>
                      <th>Purpose</th>
                      <th>Retention</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>{CONSENT_KEY}</code>
                      </td>
                      <td>Strictly necessary (technical)</td>
                      <td>
                        Records your analytics opt-in or opt-out choice so the
                        consent banner is not shown again on every visit.
                      </td>
                      <td>180 days (6 months)</td>
                    </tr>
                    <tr>
                      <td>
                        <code>{PAUSED_KEY}</code>
                      </td>
                      <td>Strictly necessary (accessibility)</td>
                      <td>
                        Remembers if you paused the home page background
                        animation (WCAG 2.2.2).
                      </td>
                      <td>Until toggled off or cleared</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                You can update or withdraw your analytics consent at any time
                using the button below or the{" "}
                <strong>Cookie preferences</strong> link in the footer, and you
                can clear browser storage at any time via your browser&apos;s
                site-data settings.
              </p>
              <p>
                <button
                  type="button"
                  className={styles.prefsButton}
                  data-consent-open=""
                >
                  Manage analytics preferences
                </button>
              </p>
            </Prose>
          </section>
        </div>

        <p className={styles.updated}>
          Last updated: {lastUpdated}. See also the{" "}
          <a href="/legal">Legal notice</a>.
        </p>
      </div>
    </SiteFrame>
  );
}
