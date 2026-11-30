import { Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { experience, portfolio, skills } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="tentang" className="site-shell profile-section" aria-labelledby="about-title">
      <Reveal className="profile-layout">
        <div className="section-heading"><SectionLabel>Tentang saya</SectionLabel><h2 id="about-title">Mengenal Rama.</h2></div>
        <div className="profile-prose">{portfolio.about.map((text) => <p key={text}>{text}</p>)}</div>
      </Reveal>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="keahlian" className="approach-section" aria-labelledby="skills-title">
      <Reveal className="site-shell">
        <div className="section-heading"><SectionLabel>Keahlian</SectionLabel><h2 id="skills-title">Frontend development.</h2></div>
        <ul className="skill-primary">{skills.primary.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        <div className="skill-support"><h3>Pengalaman teknis pendukung</h3>
          <ul className="tag-list">{skills.supporting.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      </Reveal>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="pengalaman" className="approach-section" aria-labelledby="experience-title">
      <div className="site-shell profile-layout">
        <Reveal className="section-heading experience-heading"><SectionLabel>Pengalaman</SectionLabel>
          <h2 id="experience-title">Operasional digital.</h2><p>{experience.introduction}</p>
        </Reveal>
        <div>{experience.industries.map((entry) => <Reveal key={entry.industry} className="industry">
          <p className="project-category">{entry.industry}</p><h3>{entry.focus}</h3><p>{entry.description}</p>
        </Reveal>)}</div>
      </div>
    </section>
  );
}
