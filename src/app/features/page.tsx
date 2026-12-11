import { FeatureSections } from "@/components/FeatureSections";
import { DeckText } from "@/components/DeckText";
import { PageHeader } from "@/components/PageHeader";
import { PerformanceFigures } from "@/components/PerformanceFigures";
import { SiteFrame } from "@/components/SiteFrame";
import { FEATURES_INTRO } from "@/content/features";
import { PAGES } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import styles from "./features.module.css";

export const metadata = pageMetadata(PAGES.features);

/**
 * `/features`: every Oxide feature, one anchored section each, grouped by the
 * loop (Copy deck, `/features`). The sections come from the feature-name
 * contract against the Snapshot's README lead-ins (`src/lib/features.ts`).
 */
export default function FeaturesPage() {
  const page = PAGES.features;
  const { keySentence, detail } = FEATURES_INTRO;
  return (
    <SiteFrame page={page}>
      <div className={styles.page}>
        <PageHeader
          title={page.h1}
          path={page.path}
          width="wide"
          lead={<DeckText source={keySentence} />}
        >
          <p className={styles.intro}>
            <DeckText source={detail} />
          </p>
        </PageHeader>
      </div>
      <FeatureSections />
      <PerformanceFigures />
    </SiteFrame>
  );
}
