"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { LandmarkId } from "@/config/city/buildingRegistry";
import { ProjectCard } from "@/ui/ProjectCard";
import { TechnologyStack } from "@/ui/TechnologyStack";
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
      data-panel-layout={content.layout ?? "standard"}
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

      {content.layout === "engineering-operations" && (
        <section className="engineering-operations" aria-label="Engineering project operations summary">
          <span>Project registry / resume-sourced</span>
          <strong>{content.sections.flatMap((section) => section.items).filter((item) => item.kind === "project").length} project entries</strong>
          <span>Overview / stack / implementation records</span>
        </section>
      )}

      {content.layout === "personnel-dossier" && content.dossier && (
        <section className="personnel-dossier" aria-label="Personnel identity record">
          <div className="personnel-dossier__monogram" aria-hidden="true">EY</div>
          <dl>
            <div><dt>Subject</dt><dd>{content.dossier.subjectName}</dd></div>
            <div><dt>Professional identity</dt><dd>{content.dossier.professionalIdentity}</dd></div>
            <div><dt>Record</dt><dd>Central HQ / Personnel dossier</dd></div>
          </dl>
        </section>
      )}

      {content.sections.map((section) => {
        const visibleItems = section.items.filter((item) => item.reviewStatus === "resume-source" || item.reviewStatus === "owner-supplied");
        const pendingCount = section.items.length - visibleItems.length;
        return section.presentation === "technology-stack" ? (
          <TechnologyStack key={section.id} section={section} />
        ) : (
          <section className="portfolio-panel__section" aria-labelledby={`portfolio-section-${section.id}`} key={section.id}>
            <h3 id={`portfolio-section-${section.id}`}>{section.title}</h3>
            {visibleItems.map((item) => item.projectPresentation
              ? <ProjectCard key={item.id} item={item} />
              : (
                <article className="portfolio-entry" key={item.id}>
                  <div className="portfolio-entry__heading">
                    <h4>{item.title}</h4>
                    {item.period && <span className="portfolio-entry__period">{item.period}</span>}
                  </div>
                  {item.summary && <p>{item.summary}</p>}
                  {item.image && (
                    <figure className="portfolio-project__figure">
                      {item.image.src
                        ? <Image src={item.image.src} alt={item.image.alt} width={760} height={480} sizes="(max-width: 600px) 90vw, 420px" />
                        : <div className="portfolio-project__image-placeholder" role="img" aria-label={item.image.alt}>IMAGE / PENDING</div>}
                      <figcaption>{item.image.caption}</figcaption>
                    </figure>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <ul className="portfolio-project__tags" aria-label={`${item.title} technologies and topics`}>
                      {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  )}
                  {item.links && item.links.length > 0 && (
                    <ul className="portfolio-project__links" aria-label={`${item.title} links`}>
                      {item.links.map((link) => (
                        <li key={link.label}>
                          {link.href
                            ? <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label}{link.external ? " ↗" : ""}</a>
                            : <span>{link.label} / pending</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            {pendingCount > 0 && (
              <p className="portfolio-panel__review-note">
                {pendingCount} {pendingCount === 1 ? "item needs" : "items need"} owner details or review before public display.
              </p>
            )}
          </section>
        );
      })}
      <footer className="portfolio-panel__footer">
        <span className="portfolio-panel__muted">Resume file withheld pending public-version approval.</span>
        <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
      </footer>
    </aside>
  );
}
