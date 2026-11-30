import Image from "next/image";
import { portfolio } from "@/content/portfolio";
import { HeroButton, HeroHeadline, HeroLine, HeroReveal, ScrollArt } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";

export function Hero() {
  return (
    <section className="hero" id="atas" aria-label={portfolio.role}>
      <div className="site-shell hero-inner">
        <div className="hero-art">
          <div className="hero-grid" />
          <ScrollArt hero>
            <Image
              className="hero-image"
              src="/art/orbite.webp"
              alt=""
              width={1450}
              height={967}
              preload
              sizes="(max-width: 700px) 110vw, (max-width: 1100px) 67vw, 835px"
            />
          </ScrollArt>
        </div>
        <HeroReveal>
          <HeroLine><SectionLabel>{portfolio.name}</SectionLabel></HeroLine>
          <HeroHeadline lines={portfolio.headline} />
          <HeroLine><p className="hero-description">{portfolio.description}</p></HeroLine>
          <HeroLine className="hero-actions">
            <HeroButton href="#karya">Jelajahi karya</HeroButton>
            <a href="#tentang" className="button button-secondary">Tentang saya</a>
          </HeroLine>
        </HeroReveal>
      </div>
    </section>
  );
}
