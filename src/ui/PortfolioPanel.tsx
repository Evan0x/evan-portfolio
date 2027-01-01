"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { LandmarkId } from "@/config/city/buildingRegistry";
import { landmarkPortfolioContent } from "@/data/portfolio";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";

interface PortfolioPanelProps {
  readonly landmarkId: LandmarkId | null;
  readonly open: boolean;
}

export function PortfolioPanel({ landmarkId, open }: PortfolioPanelProps) {
  const content = landmarkId ? landmarkPortfolioContent[landmarkId] : null;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const returnToOverview = useCameraNavigationStore((state) => state.returnToOverview);
  const announcement = open && content ? `${content.title} portfolio panel opened` : "";

  useEffect(() => {
    if (!open || !content || !landmarkId) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    headingRef.current?.focus();

    return () => {
      const previous = previousFocusRef.current;
      if (previous?.isConnected && previous.getClientRects().length > 0 && previous !== document.body && previous !== document.documentElement) previous.focus();
      else {
        const triggers = Array.from(document.querySelectorAll<HTMLElement>(`[data-landmark-trigger="${landmarkId}"]`));
        const visibleTrigger = triggers.find((trigger) => trigger.getClientRects().length > 0);
        (visibleTrigger ?? document.querySelector<HTMLElement>("[data-nav-menu-toggle]") ?? undefined)?.focus();
      }
    };
  }, [content, landmarkId, open]);

  if (!content || !landmarkId) return null;

  return (
    <aside
      className="portfolio-panel glass-panel"
      aria-labelledby="portfolio-panel-title"
      aria-hidden={!open}
      hidden={!open}
    >
      <header className="portfolio-panel__header">
        <div>
          <span className="city-hud__eyebrow">{content.eyebrow}</span>
          <h2 id="portfolio-panel-title" ref={headingRef} tabIndex={-1} className="portfolio-panel__title">{content.title}</h2>
        </div>
        <button className="portfolio-panel__close" type="button" onClick={() => returnToOverview()} aria-label="Close portfolio panel and return to city">
          <span aria-hidden="true">×</span><span>Close</span>
        </button>
      </header>

      {content.isPlaceholder && <p className="portfolio-panel__placeholder" role="note">Placeholder portfolio content · replace with supplied details</p>}
      <p className="portfolio-panel__summary">{content.summary}</p>

      {content.researchSummary && (
        <section className="portfolio-panel__section" aria-labelledby="portfolio-research-title">
          <h3 id="portfolio-research-title">Research summary</h3>
          <p>{content.researchSummary}</p>
        </section>
      )}

      <section className="portfolio-panel__section" aria-labelledby="portfolio-projects-title">
        <h3 id="portfolio-projects-title">Projects</h3>
        <div className="portfolio-panel__projects">
          {content.projects.map((project) => (
            <article className="portfolio-project" key={project.slug}>
              <figure className="portfolio-project__figure">
                {project.image.src
                  ? <Image src={project.image.src} alt={project.image.alt} width={760} height={480} sizes="(max-width: 600px) 90vw, 420px" />
                  : <div className="portfolio-project__image-placeholder" role="img" aria-label={project.image.alt}>IMAGE / PENDING</div>}
                <figcaption>{project.image.caption}</figcaption>
              </figure>
              <h4>{project.title}</h4>
              <p>{project.summary}</p>
              <div className="portfolio-project__tags" aria-label="Technologies">
                {project.technologies.length > 0
                  ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
                  : <span className="portfolio-panel__muted">Technology tags pending</span>}
              </div>
              <ul className="portfolio-project__links" aria-label="Project links">
                {project.externalLinks.map((link) => (
                  <li key={link.label}>
                    {link.href
                      ? <a href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                      : <span>{link.label}</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-panel__section" aria-labelledby="portfolio-timeline-title">
        <h3 id="portfolio-timeline-title">Timeline</h3>
        <ol className="portfolio-timeline">
          {content.timeline.map((entry, index) => (
            <li key={`${entry.period}-${index}`}>
              <time>{entry.period}</time>
              <h4>{entry.title}</h4>
              <p>{entry.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="portfolio-panel__footer">
        {content.resumeDownload.href
          ? <a className="portfolio-panel__resume" href={content.resumeDownload.href} download>{content.resumeDownload.label} ↓</a>
          : <span className="portfolio-panel__muted">{content.resumeDownload.label}</span>}
        <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
      </footer>
    </aside>
  );
}
