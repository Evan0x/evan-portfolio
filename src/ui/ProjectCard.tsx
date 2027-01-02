import Image from "next/image";

import type { PortfolioItem, ProjectDetail } from "@/data/portfolio";

function ProjectDetailRow({ label, detail }: { readonly label: string; readonly detail: ProjectDetail }) {
  return (
    <div className="engineering-project__detail">
      <dt>{label}</dt>
      <dd>{detail.status === "resume-source"
        ? detail.text
        : "Not described in the supplied resume. Add verified details before publication."}</dd>
    </div>
  );
}

export function ProjectCard({ item }: { readonly item: PortfolioItem }) {
  const project = item.projectPresentation;
  if (!project) return null;

  return (
    <article className="engineering-project">
      <header className="engineering-project__header">
        <div>
          <span className="engineering-project__source">Resume-sourced entry</span>
          <h4>{item.title}</h4>
          {item.period && <p className="portfolio-entry__period">{item.period}</p>}
        </div>
        <span className="engineering-project__index" aria-hidden="true">{item.id.toUpperCase().replaceAll("-", " / ")}</span>
      </header>

      <section className="engineering-project__overview" aria-label={`${item.title} overview`}>
        <h5>Project overview</h5>
        <p>{item.summary}</p>
      </section>

      {item.tags && item.tags.length > 0 && (
        <ul className="portfolio-project__tags" aria-label={`${item.title} technology stack`}>
          {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}

      <figure className="portfolio-project__figure engineering-project__screenshot">
        {project.screenshot.src
          ? <Image src={project.screenshot.src} alt={project.screenshot.alt} width={960} height={600} sizes="(max-width: 760px) 92vw, 520px" />
          : <div className="portfolio-project__image-placeholder" role="img" aria-label={project.screenshot.alt}>SCREENSHOT / PENDING</div>}
        <figcaption>{project.screenshot.caption}</figcaption>
      </figure>

      <details className="engineering-project__record">
        <summary>Implementation record</summary>
        <dl>
          <ProjectDetailRow label="Engineering problem" detail={project.engineeringProblem} />
          <ProjectDetailRow label="Architecture" detail={project.architecture} />
          <ProjectDetailRow label="Implementation details" detail={project.implementationDetails} />
          <ProjectDetailRow label="Technical challenges" detail={project.technicalChallenges} />
        </dl>
      </details>

      <footer className="engineering-project__links">
        {project.repository?.href && (
          <a href={project.repository.href} target={project.repository.external ? "_blank" : undefined} rel={project.repository.external ? "noreferrer" : undefined}>
            GitHub repository <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.liveDemonstration?.href && (
          <a href={project.liveDemonstration.href} target={project.liveDemonstration.external ? "_blank" : undefined} rel={project.liveDemonstration.external ? "noreferrer" : undefined}>
            Live demonstration <span aria-hidden="true">↗</span>
          </a>
        )}
        {!project.repository?.href && <span>Repository link not supplied</span>}
        {!project.liveDemonstration?.href && <span>Live demonstration not supplied</span>}
      </footer>
    </article>
  );
}
