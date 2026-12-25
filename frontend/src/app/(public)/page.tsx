"use client";

import HeroSetcion from "@/components/section/hero";
import HowItWorksSetcion from "@/components/section/how-it-works";
import SubjectsSetcion from "@/components/section/subjects";

export default function HomePage() {
  return (
    <div>
      <HeroSetcion />
      <HowItWorksSetcion />
      <SubjectsSetcion />
    </div>
  );
}
