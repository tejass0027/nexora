import { Hero } from "@/components/home/Hero";
import { AudienceMarquee } from "@/components/home/AudienceMarquee";
import { ProblemSection } from "@/components/home/ProblemSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { AudienceSplit } from "@/components/home/AudienceSplit";
import { VisionStatement } from "@/components/home/VisionStatement";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceMarquee />
      <ProblemSection />
      <ServicesGrid />
      <ProcessTimeline />
      <AudienceSplit />
      <VisionStatement />
      <CtaBand />
    </>
  );
}
