import { COPY } from "@/content/copy";
import { type Guide } from "@/content/guides";
import { AnchoredHeading } from "./AnchoredHeading";
import { DeckText } from "./DeckText";
import styles from "./GuideArticle.module.css";
import { Markdown } from "./Markdown";
import { PageHeader } from "./PageHeader";
import { Prose } from "./Prose";
import { SiteFrame } from "./SiteFrame";

/**
 * One guide: the page header with the deck's intro key sentence, the outline
 * sections in order, and the closing cross-link, all linear prose at the
 * reading width (Design system, Prose: Guides). The sections run down the
 * proof path's rail, a node at each heading. The closing CTA block follows
 * from `SiteFrame`.
 */
export function GuideArticle({ guide }: { guide: Guide }) {
  const { page, intro, sections, closing } = guide;
  return (
    <SiteFrame page={page}>
      <div className={styles.page}>
        <PageHeader
          title={page.h1}
          path={page.path}
          lead={<DeckText source={intro} />}
        />
        <div className={styles.rail}>
          {sections.map(({ id, heading, body }) => (
            <section key={id} className={styles.section} aria-labelledby={id}>
              <AnchoredHeading id={id} label={COPY.anchorLabel(heading)}>
                {heading}
              </AnchoredHeading>
              <Prose>
                <Markdown source={body} />
              </Prose>
            </section>
          ))}
        </div>
        {closing ? (
          <div className={styles.closing}>
            <Prose>
              <Markdown source={closing} />
            </Prose>
          </div>
        ) : null}
      </div>
    </SiteFrame>
  );
}
