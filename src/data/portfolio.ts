import type { LandmarkId } from "@/config/city/buildingRegistry";

export interface PortfolioImage {
  readonly src: string | null;
  readonly alt: string;
  readonly caption: string;
}

export interface PortfolioProject {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly image: PortfolioImage;
  readonly externalLinks: readonly { readonly label: string; readonly href: string | null }[];
}

export interface PortfolioTimelineEntry {
  readonly period: string;
  readonly title: string;
  readonly description: string;
}

export interface LandmarkPortfolioContent {
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly isPlaceholder: boolean;
  readonly projects: readonly PortfolioProject[];
  readonly timeline: readonly PortfolioTimelineEntry[];
  readonly researchSummary?: string;
  readonly resumeDownload: { readonly label: string; readonly href: string | null };
}

const placeholderProject = (slug: string, title: string): PortfolioProject => ({
  slug,
  title: `${title} — details pending`,
  summary: "Placeholder content. Replace with an approved project description and verified outcomes.",
  technologies: [],
  image: {
    src: null,
    alt: `Placeholder image for ${title}`,
    caption: "Project image pending supplied portfolio assets.",
  },
  externalLinks: [{ label: "Project link pending", href: null }],
});

const placeholderTimeline: readonly PortfolioTimelineEntry[] = [{
  period: "Dates pending",
  title: "Experience entry pending",
  description: "Add verified role, education, or milestone information here.",
}];

const placeholderContent = (title: string, eyebrow: string, projectSlug: string): LandmarkPortfolioContent => ({
  title,
  eyebrow,
  summary: "Placeholder portfolio summary. Replace this text with visitor-approved content.",
  isPlaceholder: true,
  projects: [placeholderProject(projectSlug, title)],
  timeline: placeholderTimeline,
  resumeDownload: { label: "Resume download pending", href: null },
});

/** Content is intentionally separate from rendering and remains explicitly marked until supplied. */
export const landmarkPortfolioContent: Readonly<Record<LandmarkId, LandmarkPortfolioContent>> = {
  "central-hq": placeholderContent("Central HQ", "Portfolio overview", "central-hq-project"),
  "engineering-tower": placeholderContent("Engineering Tower", "Engineering projects", "engineering-project"),
  "ai-research-lab": {
    ...placeholderContent("AI Research Lab", "Research and experiments", "ai-research-project"),
    researchSummary: "Research summary pending supplied, verified portfolio content.",
  },
  "innovation-hub": placeholderContent("Innovation Hub", "Selected work", "innovation-project"),
  "network-tower": placeholderContent("Network Tower", "Systems and infrastructure", "network-project"),
};
