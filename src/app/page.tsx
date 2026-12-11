import { DefinitionLine } from "@/components/DefinitionLine";
import { Hero } from "@/components/Hero";
import { Performance } from "@/components/Performance";
import { ProofPath } from "@/components/ProofPath";
import { SiteFrame } from "@/components/SiteFrame";
import { PAGES } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(PAGES.home);

export default function HomePage() {
  return (
    <SiteFrame page={PAGES.home}>
      <Hero />
      <DefinitionLine />
      <ProofPath />
      <Performance />
    </SiteFrame>
  );
}
