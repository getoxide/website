import { AnchoredHeading } from "@/components/AnchoredHeading";
import { Markdown } from "@/components/Markdown";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { SiteFrame } from "@/components/SiteFrame";
import { COPY } from "@/content/copy";
import { PAGES } from "@/content/pages";
import { seenBefore } from "@/lib/concept-links";
import { faqOf } from "@/lib/faq";
import { pageMetadata } from "@/lib/metadata";
import { SNAPSHOT } from "@/lib/snapshot";
import ui from "@/styles/surfaces.module.css";

export const metadata = pageMetadata(PAGES.faq);

/**
 * `/faq`: the README FAQ, derived (Content #12 addendum, point 3). Every
 * question is an anchored heading and every answer is visible text, never
 * collapsed (Design system, FAQ).
 */
export default function FaqPage() {
  const page = PAGES.faq;
  const faq = faqOf(SNAPSHOT);
  const seen = seenBefore(faq.map((entry) => entry.answer));
  return (
    <SiteFrame page={page}>
      <div className={ui.wide}>
        <PageHeader title={page.h1} path={page.path} width="wide" />
        <div className={ui.rows}>
          {faq.map(({ question, id, answer }, i) => (
            <section
              key={id}
              className={ui.row}
              aria-labelledby={id}
              data-derived=""
            >
              <div>
                <AnchoredHeading id={id} label={COPY.anchorLabel(question)}>
                  {question}
                </AnchoredHeading>
              </div>
              <Prose>
                <Markdown source={answer} conceptLinks={seen[i]} />
              </Prose>
            </section>
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
