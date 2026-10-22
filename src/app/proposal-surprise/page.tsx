import SurprisePlanningBrief from "@/components/surprise/SurprisePlanningBrief";
import type { Metadata } from "next";
import ProposalHero from "@/modules/proposal/components/ProposalHero";
import MomentStages from "@/modules/proposal/components/MomentStages";
import ExperienceSelector from "@/modules/proposal/components/ExperienceSelector";
import ProposalTypeSelector from "@/modules/proposal/components/ProposalTypeSelector";
import DiscoveryTimeline from "@/modules/proposal/components/DiscoveryTimeline";
import ProposalKit from "@/modules/proposal/components/ProposalKit";
import BuildTheMoment from "@/modules/proposal/components/BuildTheMoment";
import ProposalStyles from "@/modules/proposal/components/ProposalStyles";
import TheMoment from "@/modules/proposal/components/TheMoment";
import Pricing from "@/modules/proposal/components/Pricing";
import HowItWorks from "@/modules/proposal/components/HowItWorks";
import Trust from "@/modules/proposal/components/Trust";
import InstagramCTA from "@/modules/proposal/components/InstagramCTA";
import FAQ from "@/modules/proposal/components/FAQ";
import FinalCTA from "@/modules/proposal/components/FinalCTA";
import RelatedSurprises from "@/modules/proposal/components/RelatedSurprises";
import Schema from "@/modules/proposal/schemas";
import { proposalMetadata } from "@/modules/proposal/metadata";

export const metadata: Metadata = proposalMetadata;

export default function ProposalSurprisePage() {
  return (
    <>
      <Schema />
      <main className="overflow-x-clip bg-[#0B0710] text-[#f4efe6]">
        <ProposalHero />
        <SurprisePlanningBrief occasion="proposal" />
        <MomentStages />
        <ExperienceSelector />
        <ProposalTypeSelector />
        <DiscoveryTimeline />
        <ProposalKit />
        <BuildTheMoment />
        <ProposalStyles />
        <TheMoment />
        <Pricing />
        <HowItWorks />
        <Trust />
        <InstagramCTA />
        <FAQ />
        <RelatedSurprises />
        <FinalCTA />
      </main>
    </>
  );
}
