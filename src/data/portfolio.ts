export interface PortfolioProject {
  slug: string;
  title: string;
  summary: string;
  href?: string;
}

// Add verified project details here when portfolio content is supplied.
export const portfolioProjects: readonly PortfolioProject[] = [];
