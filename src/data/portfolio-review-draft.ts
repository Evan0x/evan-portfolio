/**
 * Internal extraction queue from reference/portfolio.md.
 * This module is not imported by routes or client components. Verify every record
 * with the owner before moving any copy into the public portfolio data module.
 */
export interface PortfolioReviewDraft {
  readonly id: string;
  readonly landmark: "central-hq" | "ai-research-lab" | "network-tower";
  readonly proposedTopic: string;
  readonly extractedClaim: string;
  readonly source: "supplemental-markdown";
  readonly ownerApprovalRequired: true;
  readonly independentVerification: "not-performed";
}

export const portfolioReviewDrafts: readonly PortfolioReviewDraft[] = [
  {
    id: "career-interests",
    landmark: "central-hq",
    proposedTopic: "Career headline, introduction, and interests",
    extractedClaim: "The supplementary file proposes a Software Engineer / Aspiring AI Infrastructure Engineer headline and interests in backend development, search and retrieval, machine-learning infrastructure, inference behavior, KV-cache management, and model evaluation. Confirm preferred wording and current focus.",
    source: "supplemental-markdown",
    ownerApprovalRequired: true,
    independentVerification: "not-performed",
  },
  {
    id: "rag-and-semantic-search",
    landmark: "ai-research-lab",
    proposedTopic: "RAG and semantic search",
    extractedClaim: "The supplementary file describes hybrid semantic and full-text search work and mentions RAG as a portfolio category. The resume supports the semantic/hybrid search work but does not name a RAG project. Confirm whether any implementation should be labeled RAG.",
    source: "supplemental-markdown",
    ownerApprovalRequired: true,
    independentVerification: "not-performed",
  },
  {
    id: "llm-inference-benchmark",
    landmark: "ai-research-lab",
    proposedTopic: "LLM inference benchmark",
    extractedClaim: "The supplementary file describes an in-progress benchmark repository and lists implementation details. It states that real-model results have not been collected. Repository contents were not independently checked for this audit; confirm current scope and status before adding any details.",
    source: "supplemental-markdown",
    ownerApprovalRequired: true,
    independentVerification: "not-performed",
  },
  {
    id: "llm-delay-discounting",
    landmark: "ai-research-lab",
    proposedTopic: "LLM Delay Discounting research design",
    extractedClaim: "The supplementary file describes a preregistered research design and planned analysis, and says completed real-model findings are not reported. Confirm whether this work should appear and how to describe its current stage.",
    source: "supplemental-markdown",
    ownerApprovalRequired: true,
    independentVerification: "not-performed",
  },
  {
    id: "research-manuscript",
    landmark: "ai-research-lab",
    proposedTopic: "Research manuscript",
    extractedClaim: "The supplementary file names a methods/pre-results draft. It is not identified as a published paper in the resume. Confirm whether a manuscript exists and whether it can be mentioned publicly; do not describe it as a publication without confirmation.",
    source: "supplemental-markdown",
    ownerApprovalRequired: true,
    independentVerification: "not-performed",
  },
];
