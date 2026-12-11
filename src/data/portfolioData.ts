export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  layer: string;
  summary: string;
  constraint: string;
  resolution: string;
}
type RepoEntry =
  | { url: string; private?: false }
  | { url?: string; private: true };

interface ProjectItem {
  // ...other fields
  repos?: {
    frontend?: RepoEntry;
    backend?: RepoEntry;
  };
  repoUrl?: string; // fallback for single-repo projects
}

export interface ProjectCaseFile {
  id: string;
  index: string;
  slug: string;
  name: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  engineeringDecisions: string[];
  outcome: string;
  stack: string[];
  image: string;
  imageAlt: string;
  repos?: {
    frontend?: RepoEntry;
    backend?: RepoEntry;
  };
  repoUrl?: string; // fallback for single-repo projects
  // repoUrl?: string;
  liveUrl?: string;
  architectureNotes: string;
  pipelineStages?: PipelineStage[];
}

export interface EngineeringExperiment {
  id: string;
  index: string;
  name: string;
  category: "AI Systems" | "Automation" | "APIs & Tools";
  year: string;
  summary: string;
  technicalFocus: string;
  stack: string[];
  repoUrl?: string;
  statusNote: string;
}

export interface EngineeringNode {
  id: string;
  label: string;
  domainId: string;
  role: string;
  connections: string[];
}

export interface EngineeringDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  nodes: string[];
}

export interface LabExploration {
  id: string;
  index: string;
  title: string;
  area: string;
  hypothesis: string;
  notes: string[];
  currentQuestion: string;
}

export const ENGINEER_PROFILE = {
  name: "Chukwu Jachike",
  shortName: "Jachike",
  title: "Software & Systems Engineer",
  location: "Nigeria · Remote Worldwide",
  availability: "Open to software engineering & intelligent systems roles",
  email: "chukwujachike175@gmail.com",
  // phone: "+2347018647050",
  phone: "+2347018647050",
  githubUrl: "https://github.com/jachvictor",
  linkedinUrl: "https://www.linkedin.com/in/chukwu-jachike-a0751b273",
};

export const EVOLUTION_CHAPTERS = [
  {
    id: "interface",
    step: "01",
    label: "Interface Craft",
    headline: "Started by obsessing over how humans feel software.",
    body: "Frontend engineering taught me precision: state transitions, layout math, latency perception, and why clarity beats visual noise. Every pixel is a contract with the person using the tool.",
    questionAsked:
      "How do we make complex workflows feel effortless in the browser?",
  },
  {
    id: "architecture",
    step: "02",
    label: "Core Software Systems",
    headline: "Moved deeper into the machinery beneath the UI.",
    body: "Interfaces are only as resilient as the data models, API boundaries, and failure recovery behind them. I shifted toward end-to-end architecture—designing predictable state machines, clean contracts, and reliable persistence.",
    questionAsked:
      "Why does a system break under real-world friction, and how do we design it to hold?",
  },
  {
    id: "intelligence",
    step: "03",
    label: "Intelligent & Automated Systems",
    headline: "Now building software that reasons, verifies, and automates.",
    body: "My focus today sits at the intersection of core software engineering, applied AI, and practical automation—turning brittle manual workflows into structured, dependable systems built for real environments.",
    questionAsked:
      "What becomes possible when deterministic engineering meets adaptive intelligence?",
  },
];

export const FEATURED_PROJECTS: ProjectCaseFile[] = [
  {
    id: "bas",
    index: "01",
    slug: "biometric-attendance-system",
    name: "BAS — Biometric Attendance System",
    category: "Identity & Spatial Verification",
    year: "2025",
    role: "Lead Systems & Full-Stack Engineer",
    summary:
      "A multi-factor lecture attendance architecture combining facial verification, geofenced spatial boundaries, and session-bound cryptographic checks to eliminate proxy check-ins.",
    problem:
      "Manual paper attendance and single-factor QR check-ins fail at university scale: sheets are forged, codes are forwarded over group chats within seconds, and lecturers lose teaching time auditing records.",
    engineeringDecisions: [
      "Enforced a three-gate verification pipeline so identity, physical presence inside the lecture hall polygon, and active session window must align simultaneously.",
      "Handled noisy campus network drops and varying mobile camera lighting by separating frame capture, local pre-validation, and asynchronous verification retries.",
      "Structured attendance ledgers with immutable check-in timestamps and device-session binding to prevent replay attacks.",
    ],
    outcome:
      "Validated end-to-end multi-factor check-in flows under realistic classroom constraints, cutting manual roll-call overhead while making proxy attendance structurally impractical.",
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Face Recognition (face-api.js)",
      "Geofencing (Bluetooth & GPS)",
    ],
    image: "/src/assets/images/project_bas_biometrics_1795360903792.jpg",
    imageAlt:
      "Optical biometric depth-mesh sensor visualization for the Biometric Attendance System",
    // repoUrl: "https://github.com/jachike",
    repos: { backend: { private: true }, frontend: { private: true } },
    architectureNotes:
      "Designed around strict client-server trust boundaries: client devices propose biometric frames and GPS coordinates, while the verification service evaluates spatial bounds, embedding thresholds, and time-boxed session tokens before committing attendance state.",
    pipelineStages: [
      {
        id: "face-vector",
        step: "Gate 01",
        title: "Facial Embedding & Liveness Gate",
        layer: "Identity Verification",
        summary:
          "Extracts facial feature embeddings from live camera capture and compares against enrolled student vectors within calibrated cosine distance thresholds.",
        constraint:
          "Low-light lecture halls and varying smartphone optics introduce false-rejection risk.",
        resolution:
          "Added client-side frame quality gating (brightness and face-alignment checks) prior to server matching to reduce wasted network payloads.",
      },
      {
        id: "geofence",
        step: "Gate 02",
        title: "Geofence Polygon Boundary",
        layer: "Spatial Verification",
        summary:
          "Validates live device coordinates against the designated lecture hall geofence radius with accuracy-margin compensation.",
        constraint:
          "Indoor GPS drift can shift reported coordinates by 10 to 25 meters near concrete walls.",
        resolution:
          "Applied accuracy-weighted tolerance envelopes and rejected spoofed stale location timestamps.",
      },
      {
        id: "session-seal",
        step: "Gate 03",
        title: "Time-Boxed Session Ledger",
        layer: "Integrity & Persistence",
        summary:
          "Binds each verified attendance record to an active lecturer-opened session window and single device fingerprint.",
        constraint:
          "Concurrent check-ins at the start of a lecture create write bursts on session tables.",
        resolution:
          "Indexed compound keys (sessionId + studentId) to guarantee idempotent single-entry writes under burst traffic.",
      },
    ],
  },
  {
    id: "zikfair",
    index: "02",
    slug: "zikfair",
    name: "ZikFair",
    category: "Marketplace & Discovery Architecture",
    year: "2024",
    role: "Product & Full-Stack Engineer",
    summary:
      "A campus commerce discovery engine built to give student-owned vendors structured visibility, category routing, and direct buyer connection across campus.",
    problem:
      "Student entrepreneurs rely on ephemeral messaging status updates to sell products and services. Potential buyers cannot search, filter by campus location, or verify active vendors.",
    engineeringDecisions: [
      "Modeled vendor storefronts, inventory listings, and campus pickup zones in MongoDB with indexed text and category queries for sub-second filtering.",
      "Built predictable client-side query caching and optimistic UI state with React Query and Zustand so browsing stays responsive on slow mobile connections.",
      "Designed an onboarding workflow tailored for busy student merchants—minimal fields, fast catalog updates, and direct contact handoff.",
    ],
    outcome:
      "Turned scattered social-status commerce into an organized, searchable campus directory built around real student buying patterns.",
    stack: [
      "Next.js",
      "TypeScript",
      "React Query",
      "Zustand",
      "Node.js",
      "MongoDB",
    ],
    image: "/src/assets/images/project_zikfair_commerce_1795360902439.jpg",
    imageAlt:
      "Spatial network visualization representing ZikFair campus business discovery routing",
    repoUrl: "https://github.com/jachike",
    repos: {
      backend: { url: "https://github.com/jachvictor/zik-fair-backend" },
      frontend: { url: "https://github.com/jachvictor/zik-fair" },
    },
    // liveUrl: "#contact",
    architectureNotes:
      "Built with mobile-first bandwidth restraint: image compression pipelines, incremental catalog hydration, and resilient filter state synchronized with URL query parameters.",
  },
  {
    id: "ece-hub",
    index: "03",
    slug: "ece-hub",
    name: "ECE Hub",
    category: "Knowledge Infrastructure",
    year: "2024",
    role: "Creator & Core Engineer",
    summary:
      "A structured engineering curriculum and study-resource archive organizing past papers, lab manuals, and course modules by academic level and semester.",
    problem:
      "Essential Electronic and Computer Engineering materials get buried in fragmented chat threads every semester, forcing new cohorts to repeatedly hunt for reliable references.",
    engineeringDecisions: [
      "Structured the information architecture strictly around academic level, semester, and course code so any resource is reachable in three interactions or fewer.",
      "Implemented strict document metadata schemas and clean preview flows so students can inspect materials quickly without downloading bloated archives.",
      "Added role-scoped curation workflows allowing verified contributors to upload and categorize materials without breaking folder taxonomy.",
    ],
    outcome:
      "Created a single durable reference hub for engineering students—replacing scattered file forwarding with searchable academic structure.",
    stack: [
      "React",
      "TypeScript",
      "REST APIs",
      "Express",
      "MongoDB",
      "Plain CSS",
    ],
    image: "/src/assets/images/project_ece_archive_1795360904560.jpg",
    imageAlt:
      "Layered electronic engineering schematics and reference hardware visualization for ECE Hub",
    // repoUrl: "https://github.com/jachike",
    repos: {
      backend: { private: true },
      frontend: { private: true },
    },
    liveUrl: "https://ece-hub.vercel.app",
    architectureNotes:
      "Prioritized zero-friction retrieval: deterministic URL routes per course code, fast client filtering, and defensive fallback handling for large PDF payloads.",
  },
  {
    id: "calculation-ally",
    index: "04",
    slug: "calculation-ally",
    name: "Calculation Ally",
    category: "Utility Web App",
    year: "2026",
    role: "Frontend Engineer",
    summary:
      "A browser-based scientific calculator with calculation history and memory storage, built for anyone who needs quick, reliable math without installing anything.",
    problem:
      "Basic calculators lose your work the moment you clear the screen, and there is no easy way to revisit a previous result or keep one for later.",
    engineeringDecisions: [
      "Centralized display, history and memory state in the Context API so every panel reads from one source of truth without a state library.",
      "Kept the app fully client-side with no backend, so every calculation runs instantly in the browser with no network dependency.",
      "Shipped the core scientific features first and put the advanced calculator behind a coming-soon page to keep the release scope tight.",
    ],
    outcome:
      "Deployed a working scientific calculator with history and memory recall, with a clear path to an advanced mode.",
    stack: ["React", "Context API", "react-icons", "Plain CSS", "Vercel"],
    image: "/src/assets/images/project_calculation_ally.jpg",
    imageAlt: "Calculation Ally scientific calculator interface",
    repoUrl: "https://github.com/jachvictor/calculation-ally",
    liveUrl: "https://calculation-ally.vercel.app/",
    architectureNotes:
      "A single-page React app with no server. Context API holds the current expression, calculation history and saved memory, and UI components subscribe to it.",
  },
  {
    id: "cipher-skill",
    index: "05",
    slug: "cipher-skill",
    name: "Cipher Skill",
    category: "Content & Reading Platform",
    year: "2026",
    role: "Frontend Engineer",
    summary:
      "A Medium-style reading platform for coding articles from different authors, with no signup required and bookmarking to save what you want to revisit.",
    problem:
      "Most article platforms put signups in front of the content, which gets in the way of developers who just want to look something up and read.",
    engineeringDecisions: [
      "Removed authentication entirely so readers go straight from landing to reading with zero friction.",
      "Used the Context API to share bookmark state across the article list and reading views.",
      "Kept the app client-side with no backend, which makes it fast to load and simple to deploy.",
    ],
    outcome:
      "Delivered a frictionless reading experience for coding resources, with bookmarking so readers can build their own reading list.",
    stack: ["React", "Context API", "react-icons", "Plain CSS"],
    image: "/src/assets/images/project_cipher_skill.jpg",
    imageAlt: "Cipher Skill coding article reading interface",
    repoUrl: "https://github.com/jachvictor/cipher-skill",
    liveUrl: "https://cipherskill.vercel.app/",
    architectureNotes:
      "A single-page React app with no server. Articles are grouped by author, and Context API manages bookmark state shared across views.",
  },
];

export const ENGINEERING_EXPERIMENTS2: EngineeringExperiment[] = [
  {
    id: "doc-triage-agent",
    index: "E-01",
    name: "Structured Document Extraction Pipeline",
    category: "AI Systems",
    year: "2026",
    summary:
      "Schema-constrained LLM ingestion workflow that turns unstructured technical notes and PDFs into validated JSON records with retry guardrails.",
    technicalFocus:
      "Prompt determinism, Zod schema validation, and deterministic fallback routing on parse failure.",
    stack: ["TypeScript", "Node.js", "Structured Outputs", "REST APIs"],
    repoUrl: "https://github.com/jachike",
    statusNote: "Active prototype",
  },
  {
    id: "workflow-dispatcher",
    index: "E-02",
    name: "Event-Driven Webhook & Task Dispatcher",
    category: "Automation",
    year: "2025",
    summary:
      "Lightweight automation worker that captures incoming webhooks, deduplicates payloads, and executes idempotent background jobs with exponential backoff.",
    technicalFocus:
      "Idempotency keys, dead-letter tracking, and predictable retry state transitions.",
    stack: ["Node.js", "Express", "Docker", "MongoDB"],
    repoUrl: "https://github.com/jachike",
    statusNote: "Internal utility",
  },
  {
    id: "auth-gateway-kit",
    index: "E-03",
    name: "Stateless RBAC & Session Rotation Template",
    category: "APIs & Tools",
    year: "2025",
    summary:
      "Reusable authentication and role-based access control layer implementing short-lived access tokens, refresh token rotation, and route-level policy guards.",
    technicalFocus:
      "Token theft detection via refresh family invalidation and clean middleware composition.",
    stack: ["TypeScript", "Express", "JWT", "Docker"],
    repoUrl: "https://github.com/jachike",
    statusNote: "Open architecture",
  },
  {
    id: "cli-scaffold-runner",
    index: "E-04",
    name: "Containerized Service Health & Deploy Probe",
    category: "Automation",
    year: "2025",
    summary:
      "Automated pre-deployment smoke checker verifying API contract responses, database readiness, and environment parity inside Dockerized builds.",
    technicalFocus:
      "Zero-dependency health assertions and reproducible container startup checks.",
    stack: ["Docker", "Node.js", "Git Workflows"],
    repoUrl: "https://github.com/jachike",
    statusNote: "Used in workflow",
  },
];

export const ENGINEERING_EXPERIMENTS: EngineeringExperiment[] = [
  {
    id: "doc-triage-agent",
    index: "E-01",
    name: "Structured Document Extraction Pipeline",
    category: "AI Systems",
    year: "2026",
    summary:
      "Design for a schema-constrained LLM ingestion workflow that turns unstructured technical notes and PDFs into validated JSON records, with retry guardrails.",
    technicalFocus:
      "Keeping prompts deterministic, validating output with Zod schemas, and routing to a deterministic fallback on parse failure.",
    stack: ["TypeScript", "Node.js", "Structured Outputs", "REST APIs"],
    statusNote: "Scoped, not built",
  },
  {
    id: "workflow-dispatcher",
    index: "E-02",
    name: "Event-Driven Webhook & Task Dispatcher",
    category: "Automation",
    year: "2025",
    summary:
      "Design for a lightweight worker that captures incoming webhooks, deduplicates payloads, and runs idempotent background jobs with exponential backoff.",
    technicalFocus:
      "Idempotency keys, dead-letter tracking, and predictable retry state transitions.",
    stack: ["Node.js", "Express", "Docker", "MongoDB"],
    statusNote: "Scoped, not built",
  },
  {
    id: "auth-gateway-kit",
    index: "E-03",
    name: "Stateless RBAC & Session Rotation Template",
    category: "APIs & Tools",
    year: "2025",
    summary:
      "Design for a reusable authentication and role-based access layer with short-lived access tokens, refresh token rotation, and route-level policy guards.",
    technicalFocus:
      "Detecting token theft through refresh-family invalidation, and composing middleware cleanly.",
    stack: ["TypeScript", "Express", "JWT", "Docker"],
    statusNote: "Scoped, not built",
  },
  {
    id: "cli-scaffold-runner",
    index: "E-04",
    name: "Containerized Service Health & Deploy Probe",
    category: "Automation",
    year: "2025",
    summary:
      "Design for a pre-deployment smoke checker that verifies API contract responses, database readiness, and environment parity inside Dockerized builds.",
    technicalFocus:
      "Zero-dependency health assertions and reproducible container startup checks.",
    stack: ["Docker", "Node.js", "Git Workflows"],
    statusNote: "Scoped, not built",
  },
];
export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    id: "software-dev",
    index: "01",
    title: "Software Development",
    subtitle: "Application Core & Language Craft",
    description:
      "Building reliable user-facing and server-side software with strict type safety, modular abstractions, and predictable runtime behavior.",
    nodes: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
    ],
  },
  {
    id: "app-state",
    index: "02",
    title: "Application & State Architecture",
    subtitle: "Boundaries, Contracts & Flow Control",
    description:
      "Designing clean communication between client interfaces and backend services—handling caching, authorization boundaries, and complex state transitions.",
    nodes: [
      "REST APIs",
      "Zustand",
      "React Query",
      "Authentication",
      "System Architecture",
    ],
  },
  {
    id: "data-infra",
    index: "03",
    title: "Data & Infrastructure",
    subtitle: "Persistence, Packaging & Delivery",
    description:
      "Structuring schemas for real query patterns, packaging reproducible runtime environments, and maintaining disciplined versioned delivery workflows.",
    nodes: [
      "MongoDB",
      "Database Modeling",
      "Git",
      "Docker",
      "Deployment Workflows",
    ],
  },
  {
    id: "exploring",
    index: "04",
    title: "Exploring",
    subtitle: "Next Horizon & Deeper Engineering",
    description:
      "Actively pushing beyond conventional web delivery into applied AI systems, deterministic automation, and foundational systems engineering.",
    nodes: [
      "Artificial Intelligence",
      "Automation",
      "Intelligent Apps",
      "Systems Engineering",
    ],
  },
];

export const ENGINEERING_NODES: EngineeringNode[] = [
  {
    id: "TypeScript",
    label: "TypeScript",
    domainId: "software-dev",
    role: "Shared type contracts across UI, API payloads, and domain logic.",
    connections: ["React", "Next.js", "Node.js", "REST APIs", "Zustand"],
  },
  {
    id: "JavaScript",
    label: "JavaScript",
    domainId: "software-dev",
    role: "Runtime foundation for browser execution, async I/O, and event loops.",
    connections: ["TypeScript", "React", "Node.js"],
  },
  {
    id: "React",
    label: "React",
    domainId: "software-dev",
    role: "Declarative component composition and deterministic UI state rendering.",
    connections: ["TypeScript", "Next.js", "Zustand", "React Query"],
  },
  {
    id: "Next.js",
    label: "Next.js",
    domainId: "software-dev",
    role: "Hybrid rendering, server actions, and route-level performance.",
    connections: [
      "React",
      "TypeScript",
      "Authentication",
      "Deployment Workflows",
    ],
  },
  {
    id: "Node.js",
    label: "Node.js",
    domainId: "software-dev",
    role: "Server runtime for API orchestration, workers, and automation pipelines.",
    connections: ["Express", "REST APIs", "MongoDB", "Docker", "Automation"],
  },
  {
    id: "Express",
    label: "Express",
    domainId: "software-dev",
    role: "Lean HTTP routing, middleware chains, and validation boundaries.",
    connections: ["Node.js", "REST APIs", "Authentication", "MongoDB"],
  },
  {
    id: "REST APIs",
    label: "REST APIs",
    domainId: "app-state",
    role: "Explicit resource contracts, status semantics, and predictable error shapes.",
    connections: [
      "Express",
      "React Query",
      "Authentication",
      "System Architecture",
    ],
  },
  {
    id: "Zustand",
    label: "Zustand",
    domainId: "app-state",
    role: "Minimalist synchronous client state stores without boilerplate overhead.",
    connections: ["React", "TypeScript", "System Architecture"],
  },
  {
    id: "React Query",
    label: "React Query",
    domainId: "app-state",
    role: "Server-state synchronization, background revalidation, and cache invalidation.",
    connections: ["React", "REST APIs", "System Architecture"],
  },
  {
    id: "Authentication",
    label: "Authentication",
    domainId: "app-state",
    role: "Session integrity, token lifecycles, and role-based access enforcement.",
    connections: ["Express", "REST APIs", "Next.js", "Database Modeling"],
  },
  {
    id: "System Architecture",
    label: "System Architecture",
    domainId: "app-state",
    role: "Decoupling modules, managing failure modes, and designing for evolution.",
    connections: [
      "REST APIs",
      "Database Modeling",
      "Docker",
      "Systems Engineering",
      "Intelligent Apps",
    ],
  },
  {
    id: "MongoDB",
    label: "MongoDB",
    domainId: "data-infra",
    role: "Document persistence, compound indexing, and aggregation pipelines.",
    connections: ["Database Modeling", "Node.js", "Express"],
  },
  {
    id: "Database Modeling",
    label: "Database Modeling",
    domainId: "data-infra",
    role: "Access-pattern-driven schema design, normalization trade-offs, and invariants.",
    connections: ["MongoDB", "System Architecture", "Authentication"],
  },
  {
    id: "Git",
    label: "Git",
    domainId: "data-infra",
    role: "Atomic commit history, branching hygiene, and collaborative code review.",
    connections: ["Deployment Workflows", "Docker"],
  },
  {
    id: "Docker",
    label: "Docker",
    domainId: "data-infra",
    role: "Environment parity, multi-stage builds, and isolated service packaging.",
    connections: [
      "Node.js",
      "Deployment Workflows",
      "System Architecture",
      "Automation",
    ],
  },
  {
    id: "Deployment Workflows",
    label: "Deployment Workflows",
    domainId: "data-infra",
    role: "Reproducible builds, environment configuration, and verification gates.",
    connections: ["Docker", "Git", "Next.js", "Automation"],
  },
  {
    id: "Artificial Intelligence",
    label: "Artificial Intelligence",
    domainId: "exploring",
    role: "Grounding probabilistic model outputs inside typed, verifiable software.",
    connections: ["Intelligent Apps", "Automation", "REST APIs"],
  },
  {
    id: "Automation",
    label: "Automation",
    domainId: "exploring",
    role: "Eliminating repetitive operational friction with reliable event pipelines.",
    connections: [
      "Node.js",
      "Docker",
      "Artificial Intelligence",
      "Deployment Workflows",
    ],
  },
  {
    id: "Intelligent Apps",
    label: "Intelligent Apps",
    domainId: "exploring",
    role: "Interfaces and workflows augmented with reasoning, retrieval, and context.",
    connections: ["Artificial Intelligence", "System Architecture", "React"],
  },
  {
    id: "Systems Engineering",
    label: "Systems Engineering",
    domainId: "exploring",
    role: "Deepening foundations in concurrency, fault tolerance, and low-level mechanics.",
    connections: ["System Architecture", "Docker", "Database Modeling"],
  },
];

export const LAB_EXPLORATIONS: LabExploration[] = [
  {
    id: "core-swe",
    index: "L-01",
    title: "Core Software Engineering & Reliability",
    area: "Foundations",
    hypothesis:
      "Most software bugs are born at state transitions and unmodeled edge cases—not inside happy-path syntax.",
    notes: [
      "Practicing explicit state-machine modeling before writing UI or route handlers.",
      "Studying idempotency, concurrency hazards, and failure-first API boundary design.",
    ],
    currentQuestion:
      "How small can we keep a system core while still handling messy real-world inputs cleanly?",
  },
  {
    id: "ai-apps",
    index: "L-02",
    title: "AI-Powered Applications with Deterministic Guardrails",
    area: "Applied AI",
    hypothesis:
      "AI features only become trustworthy products when wrapped in strict validation, clear fallback paths, and observable latency.",
    notes: [
      "Experimenting with schema-enforced tool calling and structured extraction pipelines.",
      "Designing human-in-the-loop review interfaces where model confidence is surfaced honestly.",
    ],
    currentQuestion:
      "Where should deterministic code stop and probabilistic reasoning take over?",
  },
  {
    id: "automation",
    index: "L-03",
    title: "Practical Workflow Automation",
    area: "Automation",
    hypothesis:
      "Small, well-placed automated pipelines save more real human hours than sprawling over-engineered platforms.",
    notes: [
      "Building lightweight event dispatchers, scheduled verification probes, and data-cleaning scripts.",
      "Turning repetitive administrative bottlenecks in campus and team workflows into quiet background jobs.",
    ],
    currentQuestion:
      "What daily manual process can be reduced to a reliable, auditable background loop?",
  },
  {
    id: "systems-arch",
    index: "L-04",
    title: "Systems Architecture & Real-World Constraints",
    area: "Architecture",
    hypothesis:
      "Great engineering accounts for slow networks, imperfect hardware, and human behavior from day one.",
    notes: [
      "Exploring offline-resilient client queues and low-bandwidth API payload design.",
      "Documenting architectural trade-offs openly across every new build.",
    ],
    currentQuestion:
      "How does an architecture behave when bandwidth drops, sensors drift, and users rush?",
  },
];

export const HUMAN_PRINCIPLES = [
  {
    index: "01",
    statement: "I value excellence over shortcuts.",
    context:
      "Rushed patches always send the invoice later. Doing the foundational work properly saves time where it matters.",
  },
  {
    index: "02",
    statement: "I enjoy understanding things beneath the surface.",
    context:
      "Using an abstraction is easy; knowing why it behaves the way it does under stress is where real engineering starts.",
  },
  {
    index: "03",
    statement: "I believe technology should solve meaningful problems.",
    context:
      "From campus commerce to attendance integrity, software is at its best when it removes real friction for real people.",
  },
  {
    index: "04",
    statement:
      "I'm always working toward becoming a better engineer than I was yesterday.",
    context:
      "Curiosity is not a phase—it is the operating discipline behind everything I build next.",
  },
];
