import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { WorkSection } from "@/components/work-section";
import { AboutSection, SkillsSection, ExperienceSection } from "@/components/profile-sections";
import { SiteFooter } from "@/components/site-footer";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  ...(process.env.SITE_URL ? { alternates: { canonical: "/" } } : {}),
};

export default function HomePage() {
  return (
    <>
      <SiteHeader home />
      <main id="konten" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <SiteFooter home />
    </>
  );
}
