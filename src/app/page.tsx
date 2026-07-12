import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { SystemDiagram } from "@/components/SystemDiagram";
import { ThreePrinciples } from "@/components/ThreePrinciples";
import { FounderSection } from "@/components/FounderSection";
import { Testimonials } from "@/components/Testimonials";
import { CourseCards } from "@/components/CourseCards";
import { LeadCaptureSection } from "@/components/LeadCaptureSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PainPoints />
      <SystemDiagram />
      <ThreePrinciples />
      <FounderSection />
      <Testimonials />
      <CourseCards />
      <LeadCaptureSection />
    </>
  );
}
