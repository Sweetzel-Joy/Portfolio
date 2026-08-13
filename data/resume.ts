/**
 * Single source of truth for every string on the site.
 *
 * Transcribed from "Sweetzel Joy L. Raquel.pdf" with three typo corrections:
 *   "work ethics" -> "work ethic", "problemsolving" -> "problem-solving",
 *   "Perflexity AI" -> "Perplexity AI".
 *
 * Edit here — no component hard-codes copy.
 */

export const profile = {
  firstName: "Sweetzel Joy",
  lastName: "L. Raquel",
  fullName: "Sweetzel Joy L. Raquel",
  initials: "SR",
  title: "Full Stack Web Developer",
  tagline: "I build software. I ship it. I keep it alive.",
  /** Supporting line under the tagline in the hero. */
  taglineSupport:
    "8 Years of full stack development — front end to back end, database to deployment.",
  bio: "Full Stack Web Developer with 8+ years of experience building, deploying, and supporting scalable production software.",
  photo: "/profile.jpg",
  /**
   * Background-removed PNG. When present the hero renders the layered
   * composition with the subject breaking above the card edge; when absent it
   * falls back to the framed `photo` above. Must be PNG — JPEG has no alpha.
   */
  photoCutout: "/profile-cutout.png",
  resume: "/Sweetzel-Joy-Raquel-CV.pdf",
} as const;

/**
 * The About rail, one entry per paragraph. `profile.bio` opens it and also
 * serves as the site's meta description (app/layout.tsx), so it stays a
 * self-contained summary rather than being folded into the prose here.
 */
export const aboutParagraphs = [
  profile.bio,
  "I work across the full stack — HTML, CSS, Vue.js, and JavaScript on the front-end; PHP, Node.js, and Express.js on the back-end; and databases spanning MySQL, MSSQL, and CouchDB. I also build native desktop tooling in Lazarus Pascal and script in VBA/VBScript when the job calls for it.",
  "I bring a strong work ethic, a positive attitude, and enjoy solving complex problems — from debugging tricky issues to building systems from scratch.",
] as const;

/** The lead paragraph under the Contact heading. */
export const contactIntro =
  "I'm always looking for opportunities to share what I know and learn from others beyond my current role. I'm open to connecting, collaborating, and exploring new challenges that help me grow and take the next step in my career.";

/** Sits directly above the channel cards — hence "below". */
export const contactChannelsLead =
  "Feel free to reach out through any of the channels below.";

export const contact = {
  email: "sweetzelleysico17@gmail.com",
  phone: "+63 936 042 3637",
  phoneHref: "+639360423637",
  locationShort: "Maragondon, Cavite, Philippines",
  github: "https://github.com/sweetzel-joy",
  githubHandle: "sweetzel-joy",
  linkedin: "https://www.linkedin.com/in/sweetzel-joy-raquel",
  linkedinHandle: "sweetzel-joy-raquel",
} as const;

export const stats = [
  { value: "8+", label: "Years building" },
  { value: "20+", label: "Completed projects" },
  { value: "1", label: "Company" },
  { value: "1", label: "Award" },
] as const;

/**
 * Floating pills around the hero portrait. Positions mirror three corners of the
 * reference composition; `icon` is resolved by the component so this file stays
 * free of JSX.
 *
 * Each is a live link. The pills are icon-only, so `label` is the link's
 * accessible name rather than visible text.
 */
export const heroBadges = [
  {
    id: "email",
    icon: "mail",
    label: "Email",
    href: `mailto:${contact.email}`,
    corner: "top-left",
  },
  {
    id: "linkedin",
    icon: "linkedin",
    label: "LinkedIn",
    href: contact.linkedin,
    corner: "top-right",
  },
  {
    id: "github",
    icon: "github",
    label: "GitHub",
    href: contact.github,
    corner: "bottom-right",
  },
] as const;

export type HeroBadge = (typeof heroBadges)[number];

/**
 * The divider strip under the hero portrait — a curated headline subset of the
 * stack, ordered front end first. Deliberately not derived from `skillGroups`:
 * the ten shown here and their order are a composition choice, not the whole
 * list. Spellings match `skillGroups` so the two sections never disagree.
 */
export const heroStack = [
  "HTML",
  "CSS",
  "JavaScript",
  "jQuery",
  "Vue.js",
  "React",
  "Next.js",
  "Vuetify",
  "Node.js",
  "PHP",
] as const;

export type Role = {
  id: string;
  title: string;
  period: string;
  /** Resolved to a component by Experience.tsx, so this file stays free of JSX. */
  icon: "code" | "encode";
  points: string[];
};

export type Employer = {
  id: string;
  name: string;
  /** Spans every role below it, so it outlives any single one. */
  period: string;
  roles: Role[];
};

/**
 * Grouped by employer, newest role first within each.
 *
 * "HRD (Singapore) Pte., Ltd." on the CV is the same company as "House Research
 * & Development (Singapore) Pte., Ltd." — the acronym — so both roles nest under
 * one header rather than reading as two separate employers.
 */
export const employers: Employer[] = [
  {
    id: "hrd",
    name: "House Research & Development (Singapore) Pte., Ltd.",
    period: "2015 — Present",
    roles: [
      {
        id: "hrd-dev",
        title: "Full Stack Web Developer",
        period: "2018 — Present",
        icon: "code",
        points: [
          "Design, develop and implement responsive and user-friendly web interfaces using HTML, CSS, Vue, and JavaScript.",
          "Build and maintain secure and high-performance server-side logic and web applications using PHP and NodeJS.",
          "Develop, update, and maintain internal desktop tools and client applications using Lazarus Pascal (Free Pascal).",
          "Automate repetitive tasks and workflows using VBA and VBScript.",
          "Design, implement, and optimize relational databases using MySQL and Microsoft SQL Server (MSSQL). Write complex queries, stored procedures, and ensure data integrity.",
          "Provide programming support across multiple departments, diagnosing bugs, implementing fixes, and optimizing application performance.",
          "Prepare technical documentation for developed systems, including system flow, network diagrams, ERDs, data flow, page design, database table structure, and user manuals.",
          "Basic knowledge of VBA (Visual Basic for Applications) for Excel automation.",
        ],
      },
      {
        id: "hrd-encoder",
        title: "PS5 Data Encoder",
        period: "2015 — 2018",
        icon: "encode",
        points: [
          "Encode and design the structural part of houses using PS5 software.",
        ],
      },
    ],
  },
];

export type Credential = {
  id: string;
  kind: "education" | "award";
  title: string;
  org: string;
  period: string;
  meta?: string;
};

/**
 * Study and recognition. Deliberately separate from `timeline`: these are
 * single-line credentials with no responsibility list, so they read better as a
 * compact pair in the About section than as rows on the experience rail.
 */
export const credentials: Credential[] = [
  {
    id: "pup",
    kind: "education",
    title: "Diploma in Office Management Technology",
    org: "Polytechnic University of the Philippines",
    period: "2012 — 2015",
    meta: "Maragondon, Cavite",
  },
  {
    id: "award-2019",
    kind: "award",
    title: "Most Outstanding Employee",
    org: "HRD (Singapore) Pte., Ltd.",
    period: "2019",
    meta: "Technical & Support Department",
  },
];

export type SkillGroup = {
  title: string;
  blurb: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Front End",
    blurb: "Interfaces that stay responsive and readable on every screen.",
    skills: [
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
      "Vue.js",
      "Vuetify",
      "React",
      "Next.js",
      "Pascal",
    ],
  },
  {
    title: "Back End",
    blurb: "Secure, high-performance server-side logic and realtime services.",
    skills: [
      "Node.js",
      "Express.js",
      "PHP",
      "Socket.io",
      "Visual Basic",
      "VBA",
      "VBScript",
    ],
  },
  {
    title: "Database",
    blurb: "Schema design, stored procedures, and query optimisation across relational and NoSQL systems.",
    skills: ["MySQL", "MSSQL", "Supabase", "CouchDB"],
  },
  {
    title: "Dev Tools",
    blurb: "Version control, package management, and AI-assisted workflows that speed up delivery without sacrificing quality.",
    skills: [
      "GitHub",
      "GitLab",
      "NPM",
      "Yarn",
      "Claude AI",
      "Z.AI",
      "Perplexity AI",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  summary: string;
  /** Spellings must match SKILL_ICONS keys or the badge renders without a mark. */
  stack: string[];
  /**
   * Public address, for the work that has one. A card with a `url` swaps the
   * Private placeholder for a live link; the employer systems have none, which
   * is why this is optional rather than an empty string.
   */
  url?: string;
  /**
   * Path under `public/` to a screenshot, for the work that can show one. Fills
   * the card's preview box behind the label. Optional for the same reason as
   * `url`: the internal systems have nothing shareable to show.
   */
  image?: string;
};

/**
 * Real project write-ups, added as they become shareable. No employer internals,
 * no fabricated links or metrics — every card shows the PRIVATE placeholder
 * because none of this work has a public screenshot.
 */
export const projects: Project[] = [
  {
    id: "angeles-venue",
    title: "Angeles Venue",
    summary:
      "An event venue booking website — offering a space for weddings, birthdays, and other celebrations, with package pricing and an inquiry form.",
    stack: ["React", "Vuetify"],
    url: "https://angeles-venue.vercel.app/",
    image: "/projects/angeles-venue.jpg",
  },
  {
    id: "ps5-data-management",
    title: "PS5 Data Management",
    summary:
      "A internal web-based platform for managing PS5 data across departments. Supports uploading and downloading of process data, with searchable records and history tracked per plan.",
    stack: ["Vuetify", "Node.js", "CouchDB", "JavaScript"],
  },
  {
    id: "pcd-plan-reference",
    title: "PCD Plan Reference",
    summary:
      "A web application that automatically aggregates plan information and reference data from MSSQL, MySQL, external APIs, and CSV files — consolidating scattered sources into a single reference used across teams.",
    stack: ["Vuetify", "Node.js", "MSSQL", "MySQL"],
  },
  {
    id: "panel-measurement-sheet",
    title: "Panel Measurement Sheet",
    summary:
      "A web application that automatically extracts panel size information from CSV files and generates formatted PDF outputs for factory reference.",
    stack: ["Vue.js", "Node.js", "CSV", "PDF"],
  },
  {
    id: "plan-sending-compiler",
    title: "Plan Sending Compiler",
    summary:
      "A web application that receives plan data from an API and retrieves corresponding PDF files from multiple file servers, compiling them into a single consolidated PDF for factory use, with records saved in database for tracking and reference",
    stack: ["Vue.js", "Node.js", "CouchDB"],
  },
  {
    id: "optimik-data-extraction",
    title: "Optimik Data Extraction",
    summary:
      "A web application built to extract data from CSV files and reformat it into the structure required by the Optimik system.",
    stack: ["Node.js", "Vuetify", "CSV"],
  },
  {
    id: "wall-panel-reference",
    title: "Wall Panel Reference",
    summary:
      "A web application built to gather essential panel reference data — including panel numbers and locations — from CSV files and generate formatted PDF outputs for factory reference.",
    stack: ["Node.js", "Vuetify", "CSV", "PDF"],
  },

  /* One card, not seven: the same application deployed per product area, with
     identical tags and description each time. Seven near-identical cards read
     as padding; naming the deployments in one summary shows the same scope. */
  {
    id: "plan-monitoring-systems",
    title: "Plan Monitoring Systems",
    summary:
      "Nine deployments of one plan monitoring platform — Wall & Insulation , Ceiling & Roof, Tile & Siding, Nobuchi & Uke, Plan Sending, i-cube Data Encoding, Wire Route, Solar, Nail Estimation and Cut Detail. Each retrieves plans via API and automatically syncs plan information from MSSQL using a batch file, storing records in MySQL. Enables scheduling and assignment of plans to staff, with status tracking for productivity monitoring, and sends email notifications to the factory for special-case plans.",
    stack: ["HTML", "CSS", "PHP", "MSSQL", "MySQL"],
  },
  {
    id: "hardware-checklist",
    title: "Hardware Checklist",
    summary:
      "A desktop application used to check items throughout the process and improve quality. Gathers necessary data from MSSQL and CSV files, calculates hardware quantities based on both automatic and manually inputted checklist values, and generates formatted PDF outputs. Stores records in MySQL for data retrieval, and inserts and updates data to the XPA system connected on the Japan side.",
    stack: ["Lazarus Pascal", "MSSQL", "MySQL"],
  },
  /* One card again: Plan Changes Status and Exterior Changes System arrived
     with identical tags and descriptions, so they are named in one summary
     rather than shown as two cards of the same paragraph. */
  {
    id: "change-tracking-systems",
    title: "Changes Tracking Systems",
    summary:
      "Two deployments — i-cube Plan Changes Status and Exterior Changes System — of a centralized web application used by two companies to monitor changes, sending email notifications to request status updates from the factory while enabling upload and download of updated PDF plans. Tracks the reason for each change and automatically links to the Centralized Mistake Management system when a change is due to a mistake.",
    stack: ["HTML", "CSS", "PHP"],
  },

  /* One card again: Kafun Jet Fan, Shitaji Unit and CSB Argon share a
     description and tag set, so they are named in one summary. */
  {
    id: "process-reference-systems",
    title: "Process Reference Systems",
    summary:
      "Three deployments — Kafun Jet Fan, Shitaji Unit, and CSB Argon. Each is a web application that gathers data from MSSQL and CSV files, providing production teams with a centralized reference for their process workflow.",
    stack: ["HTML", "CSS", "PHP", "MSSQL", "CSV"],
  },
  {
    id: "nail-estimation-system",
    title: "Nail Estimation System",
    summary:
      "A web application that calculates and estimates hardware quantities — including nails and glue — for orders.",
    stack: ["HTML", "CSS", "PHP"],
  },
  {
    id: "insulation-checklist",
    title: "Insulation Checklist",
    summary:
      "A procedural web-based checklist application that automatically retrieves plan specifications from MSSQL and stores them in MySQL, helping ensure zero mistakes and improving quality throughout the process.",
    stack: ["Node.js", "Vuetify", "MSSQL", "MySQL"],
  },
  {
    id: "pdf-autosender",
    title: "PDF Autosender",
    summary:
      "An automation script that sends PDF files to different server destinations, automatically creating category-based folders for organized file distribution.",
    stack: ["VBScript"],
  },
  {
    id: "special-plan-excel-automation",
    title: "Special Plan Excel Automation",
    summary:
      "An Excel spreadsheet automated with VBA macros to process and manage plan data.",
    stack: ["Visual Basic"],
  },
  {
    id: "tse-reference",
    title: "TSE Reference",
    summary:
      "A VBA-automated tool that checks server status, accesses server folders directly, and downloads CSV data for reference.",
    stack: ["VBA"],
  },
  {
    id: "attendance-monitoring",
    title: "Attendance Monitoring",
    summary:
      "A web application used to file employee absences within a department, with leader approval workflows, log-time monitoring, and summary reports for attendance and overtime.",
    stack: ["HTML", "CSS", "PHP"],
  },
  {
    id: "department-masterlist",
    title: "Department Masterlist",
    summary:
      "A web application for registering and managing department employee records, including personal information, assigned computer details, company information, and employment status.",
    stack: ["HTML", "CSS", "PHP"],
  },
];

/**
 * Stack tags offered as filters above the Projects grid, in display order —
 * descending by match count, so the two substantial filters lead and the
 * one-offs trail.
 *
 * Each string must appear verbatim in at least one project's `stack`; the row
 * skips any tag matching nothing rather than rendering a dead "(0)" pill.
 *
 * These seven partition the list exactly — 1 + 7 + 6 + 1 + 1 + 1 + 1 = 18 — so
 * no project is reachable only through "All".
 */
export const projectFilters = [
  "React",
  "Node.js",
  "PHP",
  "Lazarus Pascal",
  "VBA",
  "VBScript",
  "Visual Basic",
] as const;

export const navItems = [
  // #hero is the same target the SR logo scrolls to, so both routes behave alike.
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  // Label only — the #work anchor pairs with id="work" on the projects
  // section and is what the navbar's IntersectionObserver watches.
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;
