import { AgroGallery } from "@/components/agro-gallery";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectDetails } from "@/components/project-details";
import { projects } from "@/content/projects";

type ProjectProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    ...(process.env.SITE_URL ? { alternates: { canonical: `/karya/${slug}` } } : {}),
    openGraph: { title: `${project.name} | Rama, Frontend Developer`, description: project.summary, locale: "id_ID", type: "article" },
  };
}

export default async function ProjectPage({ params }: ProjectProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main className="site-shell case-page" id="konten" tabIndex={-1}>
        <article id="atas">
          <header className="case-hero">
            <Link href="/#karya" className="footer-link">Kembali ke karya</Link>
            <SectionLabel>{project.category}</SectionLabel>
            <h1>{project.name}</h1>
            <p className="case-summary">{project.summary}</p>
            <ul className="tag-list" aria-label="Teknologi proyek">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </header>
          {project.preview === "agro" && <AgroGallery />}
          <div className="case-sections">
            {project.sections.map((section) => (
              <section key={section.title}>
                <Reveal className="case-section">
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </Reveal>
              </section>
            ))}
          </div>
          <ProjectDetails project={project} />
          {project.links?.length ? (
            <ul className="case-links" aria-label="Tautan proyek">
              {project.links.map((link) => <li key={link.href}><a className="project-link" href={link.href}>{link.label}</a></li>)}
            </ul>
          ) : null}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
