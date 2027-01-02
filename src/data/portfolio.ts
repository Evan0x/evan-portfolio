import type { LandmarkId } from "@/config/city/buildingRegistry";

export type PortfolioSource = "resume" | "supplemental" | "owner" | "not-supplied";
export type PortfolioReviewStatus = "resume-source" | "owner-supplied" | "owner-review" | "missing";
export type PortfolioItemKind =
  | "about"
  | "education"
  | "interest"
  | "project"
  | "skill-group"
  | "research"
  | "publication"
  | "experience"
  | "hackathon"
  | "award"
  | "entrepreneurial-project"
  | "profile-link"
  | "contact"
  | "resume-download";

export interface PortfolioLink {
  readonly label: string;
  readonly href: string | null;
  readonly external: boolean;
}

export interface PortfolioImage {
  readonly src: string | null;
  readonly alt: string;
  readonly caption: string;
}

export interface PortfolioItem {
  readonly id: string;
  readonly kind: PortfolioItemKind;
  readonly title: string;
  readonly summary: string;
  readonly source: PortfolioSource;
  readonly reviewStatus: PortfolioReviewStatus;
  readonly period?: string;
  readonly tags?: readonly string[];
  readonly links?: readonly PortfolioLink[];
  readonly image?: PortfolioImage | null;
}

export interface PortfolioSection {
  readonly id: string;
  readonly title: string;
  readonly items: readonly PortfolioItem[];
}

export interface LandmarkPortfolioContent {
  readonly landmarkId: LandmarkId;
  readonly layout?: "standard" | "personnel-dossier";
  readonly dossier?: { readonly subjectName: string; readonly professionalIdentity: string };
  readonly title: string;
  readonly eyebrow: string;
  readonly sections: readonly PortfolioSection[];
}

const resumeItem = (item: Omit<PortfolioItem, "source" | "reviewStatus">): PortfolioItem => ({
  ...item,
  source: "resume",
  reviewStatus: "resume-source",
});

const missingItem = (item: Omit<PortfolioItem, "source" | "reviewStatus">): PortfolioItem => ({
  ...item,
  source: "not-supplied",
  reviewStatus: "missing",
});

const ownerItem = (item: Omit<PortfolioItem, "source" | "reviewStatus">): PortfolioItem => ({
  ...item,
  source: "owner",
  reviewStatus: "owner-supplied",
});

const projectImage = (title: string): PortfolioImage => ({
  src: null,
  alt: `${title} project image placeholder`,
  caption: "Project image not supplied.",
});

const projectLink = (label: string, href: string): PortfolioLink => ({ label, href, external: true });

export const landmarkPortfolioContent: Readonly<Record<LandmarkId, LandmarkPortfolioContent>> = {
  "central-hq": {
    landmarkId: "central-hq",
    layout: "personnel-dossier",
    dossier: { subjectName: "Evan Yibole", professionalIdentity: "Software Engineer and Aspiring AI Infrastructure Engineer" },
    title: "Central HQ",
    eyebrow: "Personnel dossier / Professional profile",
    sections: [
      {
        id: "professional-introduction",
        title: "Professional introduction",
        items: [ownerItem({
          id: "profile-summary",
          kind: "about",
          title: "Evan Yibole",
          summary: "Software Engineer and Aspiring AI Infrastructure Engineer.",
        })],
      },
      {
        id: "education",
        title: "Education",
        items: [
          resumeItem({
            id: "gmu-computer-science",
            kind: "education",
            title: "George Mason University",
            summary: "The supplied resume lists a B.S. in Computer Science, GPA 3.81/4.0, and expected graduation in May 2029. Confirm that these details remain current before publication.",
            period: "Expected May 2029",
            tags: ["B.S. in Computer Science", "GPA 3.81/4.0"],
          }),
          ownerItem({
            id: "augustana-college",
            kind: "education",
            title: "Augustana College",
            summary: "Institution supplied by the portfolio owner. Program, attendance dates, and credential details were not supplied.",
          }),
        ],
      },
      {
        id: "technical-interests",
        title: "Technical interests",
        items: [ownerItem({
          id: "technical-interests-list",
          kind: "interest",
          title: "Areas of interest",
          summary: "Technical interests supplied by the portfolio owner.",
          tags: [
            "Software engineering",
            "Artificial intelligence",
            "Machine learning systems",
            "Distributed systems",
            "LLM inference infrastructure",
            "Memory optimization",
          ],
        })],
      },
      {
        id: "engineering-philosophy",
        title: "Engineering philosophy",
        items: [missingItem({
          id: "engineering-philosophy-pending",
          kind: "about",
          title: "Owner input needed",
          summary: "No engineering philosophy statement has been supplied. Add the portfolio owner’s own wording before publication.",
        })],
      },
      {
        id: "career-direction",
        title: "Career direction",
        items: [ownerItem({
          id: "career-direction-summary",
          kind: "interest",
          title: "Software engineering / AI infrastructure",
          summary: "Professional identity supplied by the portfolio owner: Software Engineer and Aspiring AI Infrastructure Engineer.",
          tags: ["Software Engineer", "Aspiring AI Infrastructure Engineer"],
        })],
      },
      {
        id: "personal-background",
        title: "Personal background",
        items: [missingItem({
          id: "personal-background-pending",
          kind: "about",
          title: "Owner input needed",
          summary: "Personal background details were not supplied. This section remains intentionally blank until approved wording is provided.",
        })],
      },
    ],
  },
  "engineering-tower": {
    landmarkId: "engineering-tower",
    title: "Engineering Tower",
    eyebrow: "Software / Projects / Stack",
    sections: [
      {
        id: "software-projects",
        title: "Software engineering projects",
        items: [
          resumeItem({
            id: "syllapin",
            kind: "project",
            title: "Syllapin — Founder & Software Engineer",
            period: "2026–Present",
            summary: "Built a Java and Spring Boot API using Apache PDFBox and Gemini to extract assignment, quiz, and exam dates from syllabi for downloadable .ics calendars. Built a React review and edit interface with upload validation, source-quote verification, and Spring MVC tests. Automated tests with GitHub Actions and reduced Docker image size by 48% with multi-stage builds.",
            tags: ["Java", "Spring Boot", "React", "Apache PDFBox", "Gemini", "GitHub Actions", "Docker"],
            image: projectImage("Syllapin"),
            links: [projectLink("GitHub repository", "https://github.com/Evan0x/Syllapin")],
          }),
          resumeItem({
            id: "aveloop",
            kind: "project",
            title: "AveLoop — Wajo Hackathon",
            period: "October 2026",
            summary: "Built a parser for medications, follow-ups, and warning signs in discharge notes or photos, with a review screen for confirming dates. Integrated Fo’s voice agent via MCP for reminders, clinic or pharmacy calls, and spoken playback of an approved plan.",
            tags: ["MCP", "Voice agent"],
            image: projectImage("AveLoop"),
            links: [projectLink("Demo", "https://aveloop.vercel.app")],
          }),
          resumeItem({
            id: "avelamed",
            kind: "project",
            title: "AvelaMed — AugieHack Health Track",
            period: "April 2026",
            summary: "Contributed to backend development and interface design for a full-stack healthcare application with a multi-page patient and results workflow. Earned an Honorable Mention in the health track.",
            image: projectImage("AvelaMed"),
            links: [projectLink("Demo", "https://avelamed.vercel.app")],
          }),
        ],
      },
      {
        id: "programming-languages",
        title: "Programming languages",
        items: [resumeItem({
          id: "languages",
          kind: "skill-group",
          title: "Languages listed on the resume",
          summary: "",
          tags: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "HTML/CSS", "C++", "Rust", "Go", "Kotlin"],
        })],
      },
      {
        id: "technical-skills-stack",
        title: "Technical skills / technology stack",
        items: [
          resumeItem({ id: "frameworks", kind: "skill-group", title: "Frameworks & libraries", summary: "", tags: ["React", "Next.js", "Node.js", "Express", "Spring Boot", "JUnit", "Sentence Transformers", "FastAPI", "PyTorch"] }),
          resumeItem({ id: "databases-data-tools", kind: "skill-group", title: "Databases & data tools", summary: "", tags: ["Supabase", "PostgreSQL", "pgvector", "MongoDB", "Pandas", "NumPy", "Matplotlib"] }),
          resumeItem({ id: "developer-tools", kind: "skill-group", title: "Tools & platforms", summary: "", tags: ["AWS", "Docker", "Git", "GitHub Actions", "Linux", "REST APIs", "OAuth", "LLM API"] }),
        ],
      },
    ],
  },
  "ai-research-lab": {
    landmarkId: "ai-research-lab",
    title: "AI Research Lab",
    eyebrow: "Inference / Search / Research",
    sections: [
      {
        id: "memflow",
        title: "MemFlow",
        items: [resumeItem({
          id: "memflow-project",
          kind: "project",
          title: "MemFlow — Adaptive Tensor Memory Management Engine",
          period: "In progress",
          summary: "The resume describes an AI inference engine using hierarchical RAM–SSD tensor storage, dynamic memory allocation, and layer-wise model execution under configurable memory constraints. It also describes a cost-aware adaptive eviction algorithm and concurrent tensor prefetching. No performance measurements are supplied.",
          tags: ["AI inference", "Tensor memory", "Adaptive eviction", "Prefetching"],
          image: projectImage("MemFlow"),
          links: [projectLink("GitHub repository", "https://github.com/Evan0x/MemFlow")],
        })],
      },
      {
        id: "ai-infrastructure",
        title: "AI infrastructure projects",
        items: [missingItem({
          id: "llm-inference-benchmark",
          kind: "research",
          title: "Additional AI infrastructure project pending review",
          summary: "The supplied resume does not list an inference benchmark project. Supplementary project notes are held for owner review and repository verification.",
        })],
      },
      {
        id: "machine-learning",
        title: "Machine learning",
        items: [missingItem({
          id: "machine-learning-experience-missing",
          kind: "research",
          title: "Additional machine-learning work not supplied",
          summary: "The resume lists PyTorch and Sentence Transformers in the technology skills section but does not provide a separate machine-learning project or publication record beyond MemFlow.",
        })],
      },
      {
        id: "rag-semantic-search",
        title: "RAG & semantic search",
        items: [
          resumeItem({
            id: "knobull-semantic-search",
            kind: "research",
            title: "Semantic and hybrid search at Knobull",
            summary: "The resume describes a Python ingestion pipeline using a locally hosted Sentence Transformer model and Supabase/pgvector, plus an Express hybrid search API combining semantic and full-text results with Reciprocal Rank Fusion. RAG is not named in the resume.",
            tags: ["Sentence Transformers", "Supabase", "pgvector", "Semantic search", "Reciprocal Rank Fusion"],
          }),
          missingItem({
            id: "rag-details-missing",
            kind: "research",
            title: "RAG project details not supplied",
            summary: "No project explicitly described as retrieval-augmented generation appears in the supplied resume. Confirm whether the Knobull work should be described as RAG.",
          }),
        ],
      },
      {
        id: "research-publications",
        title: "Research & publications",
        items: [
          missingItem({
            id: "additional-research-review",
            kind: "research",
            title: "Supplemental research information pending review",
            summary: "No additional research project or publication is listed in the resume. Supplementary research notes are held for owner review; no publication claim is made.",
          }),
        ],
      },
    ],
  },
  "innovation-hub": {
    landmarkId: "innovation-hub",
    title: "Innovation Hub",
    eyebrow: "Experience / Hackathons / Recognition",
    sections: [
      {
        id: "internships-work-experience",
        title: "Internships & work experience",
        items: [resumeItem({
          id: "knobull-internship",
          kind: "experience",
          title: "Software Engineering Intern — Knobull, Inc.",
          period: "May–August 2026",
          summary: "Built a Python ingestion pipeline that chunked course text, generated embeddings with a locally hosted Sentence Transformer model, and stored them in Supabase with pgvector. Built an Express hybrid search API using semantic and full-text results with Reciprocal Rank Fusion. Improved React accessibility and mobile layouts with ARIA attributes and responsive breakpoints.",
          tags: ["Python", "Sentence Transformers", "Supabase", "pgvector", "Express", "React", "ARIA"],
        })],
      },
      {
        id: "hackathons",
        title: "Hackathons",
        items: [
          resumeItem({ id: "wajo-hackathon", kind: "hackathon", title: "Wajo Hackathon — AveLoop", period: "October 2026", summary: "Built AveLoop, a discharge-instructions parser with a review workflow and voice-agent integration." }),
          resumeItem({ id: "augiehack", kind: "hackathon", title: "AugieHack Health Track — AvelaMed", period: "April 2026", summary: "Contributed to backend development and interface design for a full-stack healthcare application." }),
        ],
      },
      {
        id: "awards",
        title: "Awards",
        items: [resumeItem({
          id: "avelamed-honorable-mention",
          kind: "award",
          title: "Honorable Mention — AugieHack Health Track",
          period: "April 2026",
          summary: "The resume attributes this recognition to AvelaMed.",
        })],
      },
      {
        id: "entrepreneurial-projects",
        title: "Entrepreneurial projects",
        items: [resumeItem({
          id: "syllapin-founder",
          kind: "entrepreneurial-project",
          title: "Syllapin — Founder & Software Engineer",
          period: "2026–Present",
          summary: "The resume lists a founder role and describes a syllabus-to-calendar application. See Engineering Tower for the implementation details.",
          links: [projectLink("GitHub repository", "https://github.com/Evan0x/Syllapin")],
        })],
      },
      {
        id: "activities",
        title: "Activities",
        items: [resumeItem({
          id: "student-activities",
          kind: "experience",
          title: "Student activities",
          summary: "Google Developer Student Club, Game Development Club, InterVarsity, and LeetCode Club.",
        })],
      },
    ],
  },
  "network-tower": {
    landmarkId: "network-tower",
    title: "Network Tower",
    eyebrow: "Profiles / Contact / Resume",
    sections: [
      {
        id: "professional-profiles",
        title: "Professional profiles",
        items: [
          resumeItem({ id: "github-profile", kind: "profile-link", title: "GitHub", summary: "", links: [projectLink("github.com/Evan0x", "https://github.com/Evan0x")] }),
          resumeItem({ id: "linkedin-profile", kind: "profile-link", title: "LinkedIn", summary: "", links: [projectLink("linkedin.com/in/evanyibole", "https://linkedin.com/in/evanyibole")] }),
          resumeItem({ id: "portfolio-profile", kind: "profile-link", title: "Existing portfolio", summary: "", links: [projectLink("evan0x.github.io", "https://evan0x.github.io")] }),
        ],
      },
      {
        id: "professional-contact",
        title: "Professional contact",
        items: [resumeItem({
          id: "professional-email",
          kind: "contact",
          title: "Professional email",
          summary: "Professional contact address listed in the supplied resume. Confirm it remains the preferred public contact before launch.",
          links: [{ label: "fyibole@gmu.edu", href: "mailto:fyibole@gmu.edu", external: false }],
        })],
      },
      {
        id: "resume-download",
        title: "Resume download",
        items: [missingItem({
          id: "public-resume",
          kind: "resume-download",
          title: "Public resume not published",
          summary: "The private reference PDF remains outside public assets. Supply and approve a public-safe copy before enabling a download.",
        })],
      },
    ],
  },
};

export const portfolioLandmarkIds = Object.freeze(Object.keys(landmarkPortfolioContent) as LandmarkId[]);
