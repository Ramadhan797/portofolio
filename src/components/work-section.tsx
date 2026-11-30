import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { projects } from "@/content/projects";

export function WorkSection() {
  return (
    <section id="karya" className="site-shell work-section" aria-labelledby="karya-title">
      <Reveal className="section-heading">
        <SectionLabel>Karya</SectionLabel>
        <h2 id="karya-title">Proyek terpilih.</h2>
      </Reveal>
      {projects.length ? (
        <div className="project-list">
          <ProjectCard project={projects[0]} />
          {projects.slice(1).map((project) => <Link key={project.slug} className="project-link" href={`/karya/${project.slug}`}>Studi kasus lain · {project.name}</Link>)}
        </div>
      ) : (
        <p className="empty-state">Belum ada proyek yang ditampilkan.</p>
      )}
    </section>
  );
}
