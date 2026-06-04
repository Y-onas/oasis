import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/home/HeroSection";
import { StickyTabNav } from "@/components/home/StickyTabNav";
import { OverviewSection } from "@/components/home/OverviewSection";
import { TestsProceduresSection } from "@/components/home/TestsProceduresSection";
import { ConditionsSection } from "@/components/home/ConditionsSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { SpecialtyGroupsSection } from "@/components/home/SpecialtyGroupsSection";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { LocationsSection } from "@/components/home/LocationsSection";
import { FAQSection } from "@/components/home/FAQSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Oasis ENT Center — Advanced Ear, Nose & Throat Care in Addis Ababa",
      },
      {
        name: "description",
        content:
          "Oasis ENT Center delivers world-class otolaryngology care with board-certified specialists, modern equipment, and patient-centered treatment in Addis Ababa, Ethiopia.",
      },
      { property: "og:title", content: "Oasis ENT Center — Advanced ENT Care You Can Trust" },
      { property: "og:description", content: "Ethiopia's leading ENT center providing comprehensive ear, nose, throat, and head & neck care." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <HeroSection />
      <StickyTabNav />
      <OverviewSection />
      <TestsProceduresSection />
      <ConditionsSection />
      <DoctorsSection />
      <SpecialtyGroupsSection />
      <AppointmentCTA />
      <TestimonialsSection />
      <FAQSection />
      <LocationsSection />
    </main>
  );
}
