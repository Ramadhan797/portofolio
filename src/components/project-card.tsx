import Image from "next/image";
import Link from "next/link";
import { CodeXml, Sprout } from "lucide-react";
import { Reveal, ScrollArt } from "@/components/motion";
import { portfolio } from "@/content/portfolio";
import type { Project } from "@/content/projects";

function PortfolioPreview() {
  return (
    <div className="project-window">
      <div className="project-window-bar">
        <CodeXml size={14} strokeWidth={1.8} />
        <span>{portfolio.name.toLowerCase()}</span>
        <i />
      </div>
      <div className="project-window-body">
        <div className="project-window-copy">
          <span>{portfolio.role}</span>
          <p>{portfolio.headline[0]}<br /><strong>{portfolio.headline[1]}</strong></p>
        </div>
        <Image src="/art/orbite.webp" alt="" width={1450} height={967} sizes="500px" />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const hasVisual = project.cover || Boolean(project.preview);
  return (
    <Reveal scale>
      <article className={hasVisual ? "project-card" : "project-card project-card-text-only"}>
        {hasVisual && <div className="project-visual">
          {project.cover ? (
            <>
              {project.cover.alt && <span className="sr-only">{project.cover.alt}</span>}
              <ScrollArt>
                <Image className="custom-cover" src={project.cover.src} alt="" fill sizes="(max-width: 700px) 100vw, 55vw" />
              </ScrollArt>
            </>
          ) : project.preview === "agro" ? (
            <div className="agro-diagram">
              <Sprout size={48} strokeWidth={1.25} aria-hidden="true" />
              <p>Skema rekomendasi Agro Tree</p>
              <ol><li>Data tanah &amp; lingkungan</li><li>Model Decision Tree</li><li>Rekomendasi tanaman</li></ol>
            </div>
          ) : (
            <ScrollArt><PortfolioPreview /></ScrollArt>
          )}
        </div>}
        <div className="project-copy">
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="project-summary">{project.summary}</p>
          <ul className="tag-list" aria-label="Teknologi proyek">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <Link className="project-link" href={`/karya/${project.slug}`}>
            Baca studi kasus<span className="sr-only"> {project.name}</span>
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
