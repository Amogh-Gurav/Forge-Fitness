import { HeroSection } from "@/components/sections/HeroSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { MembershipPreview } from "@/components/sections/MembershipPreview";
import { ProgramsOverview } from "@/components/sections/ProgramsOverview";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseUs />
      <MembershipPreview />
      <ProgramsOverview />
      <Testimonials />
    </>
  );
}
