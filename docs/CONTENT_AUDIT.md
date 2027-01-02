# NEO//CITY portfolio content audit

Updated: 2027-01-02

## Sources and handling

- Primary source: the one-page supplied resume PDF. PDF text extraction was checked against a rendered page. The PDF metadata gives a creation/modification date of December 29, 2026; the PDF itself does not identify a version number.
- Supplementary source: `reference/portfolio.md`. The requested `reference/portfolio-info.md` was not present. The supplied Markdown calls the resume “v5” and says some project details were repository-verified on January 1, 2027; those supplementary statements were not independently verified during this work.
- No external repositories, profile pages, demo sites, or email destinations were opened or verified.
- `reference/` is ignored by Git and is not copied into `public/` or referenced by an App Router route. No resume PDF or phone number is linked from the site. The resume remains private pending approval of a public-safe copy.
- The resume lists a phone number and Fairfax, Virginia. Both are omitted from application data. The street address is not present in the inspected PDF.

## Extracted resume information

### Education

- George Mason University, B.S. in Computer Science.
- GPA 3.81/4.0; expected May 2029.
- Coursework: Object-Oriented Programming, Discrete Math, Data Structures & Algorithms, and Web Programming.
- Additional training: AI Engineering 301 (CodePath).

### Experience and projects

- Knobull, Inc., Software Engineering Intern, May–August 2026: Python course-document ingestion, locally hosted Sentence Transformer embeddings, Supabase/pgvector storage, Express hybrid semantic/full-text search with Reciprocal Rank Fusion, and React accessibility/mobile improvements.
- Syllapin, Founder & Software Engineer, 2026–Present: Java/Spring Boot API, Apache PDFBox and Gemini extraction, .ics export, React review/edit flow, upload validation, source-quote verification, Spring MVC tests, GitHub Actions, and a resume-stated 48% Docker image-size reduction.
- AveLoop, Wajo Hackathon, October 2026: discharge-instructions parser, review of dates, and Fo voice-agent integration via MCP.
- AvelaMed, AugieHack Health Track, April 2026: backend and interface contributions to a healthcare workflow; Honorable Mention.
- MemFlow, in progress: AI inference engine with hierarchical RAM–SSD tensor storage, dynamic allocation, layer-wise execution under configurable memory constraints, adaptive eviction, and concurrent tensor prefetching. No performance measurements are stated in the resume.
- Activities: Google Developer Student Club, Game Development Club, InterVarsity, and LeetCode Club.

### Skills and public destinations listed in the resume

- Languages: Python, TypeScript, JavaScript, Java, SQL, HTML/CSS, C++, Rust, Go, Kotlin.
- Frameworks/libraries: React, Next.js, Node.js, Express, Spring Boot, JUnit, Sentence Transformers, FastAPI, PyTorch.
- Databases/data: Supabase, PostgreSQL, pgvector, MongoDB, Pandas, NumPy, Matplotlib.
- Tools/platforms: AWS, Docker, Git, GitHub Actions, Linux, REST APIs, OAuth, LLM API.
- GitHub, LinkedIn, existing portfolio URL, and a George Mason email are listed. Links have not been independently tested. The email is in the typed Network Tower content and should be confirmed as the preferred public contact before launch.

## Content assigned to each building

| Building | Public data from the primary resume | Held for review or missing |
| --- | --- | --- |
| Central HQ | About/education summary, degree, GPA, expected graduation, coursework, CodePath training | Career-interest wording comes only from supplementary notes; it is held out of the live panel pending owner review. |
| Engineering Tower | Syllapin, AveLoop, AvelaMed, languages, frameworks, databases, data tools, and developer tools | Project images were not supplied. The Syllapin 48% metric is reproduced only as stated in the resume and should be confirmed before launch. |
| AI Research Lab | MemFlow resume description and status; Knobull semantic/hybrid search work, attributed to the resume | RAG is not named in the resume. Benchmark and delay-discounting details/manuscript status come from supplementary notes and await review. No publication is listed in the resume. |
| Innovation Hub | Knobull internship, Wajo and AugieHack entries, AvelaMed Honorable Mention, Syllapin founder role, activities | More dates, role detail, award context, and entrepreneurial outcomes were not supplied. |
| Network Tower | GitHub, LinkedIn, existing portfolio, professional email | Links/contact need owner confirmation. Public resume download is disabled; a public-safe approved PDF has not been supplied. |

## Missing information

- A resume-approved public introduction and preferred career-interest statement.
- A specific RAG project description, if one exists; the resume supports semantic and hybrid search but does not call it RAG.
- Current repository-backed scope for the supplementary LLM inference benchmark and LLM Delay Discounting project.
- Publication details: venue, status, coauthors, and a public link. The supplementary file describes a draft, not an established publication.
- Project images, screenshots, captions, additional portfolio timeline dates, and any further project outcomes.
- A public-safe resume copy and confirmation of profile/contact destinations.
- Confirmation that GPA, expected graduation, and the Syllapin image-size metric remain current and may be published.

## Conflicts and uncertainty

- No direct disagreement was found between the resume and supplementary Markdown for the degree, GPA, expected graduation, Knobull dates, Syllapin role/date, listed contact details, or the two hackathon project dates.
- The PDF metadata dates the file to December 29, 2026; “Resume v5” appears only in supplementary Markdown. The user identified the PDF as the latest resume, so it was treated as primary, but its version label cannot be independently confirmed from the PDF.
- Supplementary project descriptions are not treated as verified resume facts. The supplemental statement that repository details were verified on January 1 was not independently checked. Those drafts are kept in `src/data/portfolio-review-draft.ts`, which is not imported by the app UI.
- The resume’s Syllapin bullet states a 48% Docker image-size reduction. No baseline/build artifacts were provided to independently reproduce it.

## Approval checklist

- Confirm profile links and whether the university email should be public.
- Approve or revise the public introduction and career interests.
- Review the supplementary LLM inference benchmark, LLM Delay Discounting, and manuscript statements; confirm current status and approve any public wording.
- Confirm whether Knobull semantic search should be described as RAG (the resume itself does not say RAG).
- Confirm current GPA, expected graduation date, and Syllapin 48% metric.
- Supply project imagery and an approved public resume PDF after removing anything you do not want distributed.
- Until the public PDF is approved, keep the resume download link unset. The provided reference PDF is not copied to `public/`.

## Phase 15 — Central HQ dossier update

- Owner supplied the professional identity “Software Engineer and Aspiring AI Infrastructure Engineer,” plus six technical interests: Software engineering, Artificial intelligence, Machine learning systems, Distributed systems, LLM inference infrastructure, and Memory optimization. These are recorded as owner-supplied data, not inferred.
- George Mason University and Augustana College are listed. The George Mason B.S. in Computer Science, 3.81/4.0 GPA, and expected May 2029 date are carried forward verbatim from the primary resume and should be confirmed for currency. Augustana College has no program, credential, GPA, or attendance dates supplied; none are added.
- No engineering philosophy or personal-background wording was supplied. Both dossier sections visibly request owner input.
- The Central HQ panel uses a dossier-specific presentation style but the existing portfolio renderer and navigation behavior. No city geometry, camera path, or building interaction code was changed.
