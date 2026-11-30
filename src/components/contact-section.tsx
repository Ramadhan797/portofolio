import { portfolio } from "@/content/portfolio";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";

export function ContactSection() {
  return (
    <section id="kontak" className="site-shell contact-section" aria-labelledby="kontak-title">
      <Reveal className="contact-grid">
        <div className="section-heading">
          <SectionLabel>Kontak</SectionLabel>
          <h2 id="kontak-title">Mari bertukar ide.</h2>
          <p className="contact-description">
            {portfolio.contact}
          </p>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
