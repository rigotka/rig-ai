"use client";

import FaqSection from "@/components/section/faq-section";
import HeroSetcion from "@/components/section/hero";
import HowItWorksSetcion from "@/components/section/how-it-works";
import ServicesSection from "@/components/section/services-section";
import SubjectsSetcion from "@/components/section/subjects";

export default function HomePage() {
  return (
    <div>
      <HeroSetcion />
      <HowItWorksSetcion />
      <ServicesSection />
      <SubjectsSetcion />
      <FaqSection />
    </div>
  );
}
