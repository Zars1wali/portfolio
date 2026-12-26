/**
 * lib/profile.ts
 * The one place identity, experience, education and skills are written down.
 * Home, About, Résumé, the footer, JSON-LD and the share image all read from here,
 * so a fact can only be stated one way.
 *
 * Rule (AGENTS.md): nothing here is invented. Each entry traces to the CV
 * (public/resume.pdf), a repository, or a live site. Where the source is thin,
 * the wording stays thin. Items marked CONFIRM need the owner's word.
 */

export const profile = {
  name: "Umer Wali",
  handle: "zarss",
  title: "AI Engineer",
  employer: "Firnas Tech",
  location: "Abbottabad, Pakistan",
  // One sentence, used as the meta description and under the hero headline.
  summary:
    "AI engineer in Abbottabad, Pakistan. I build LLM agents, the checks that keep them honest, and the product around them.",
  email: "walizar34@gmail.com",
  links: {
    github: "https://github.com/Zars1wali",
    linkedin: "https://www.linkedin.com/in/umer-wali-803271285",
    resume: "/resume.pdf",
  },
} as const;

export interface Job {
  /** Shown in the date column. */
  when: string;
  /** True for the role held today: shows the live dot. */
  current?: boolean;
  role: string;
  org: string;
  orgUrl?: string;
  where: string;
  /** One or two plain sentences. */
  summary: string;
  points?: string[];
  /** Slugs in content/projects that prove the entry. */
  projects?: string[];
}

export const experience: Job[] = [
  {
    // CONFIRM: start date and exact title at Firnas Tech. The CV predates the job.
    when: "Now",
    current: true,
    role: "AI Engineer",
    org: "Firnas Tech",
    orgUrl: "https://firnas.tech",
    where: "Abbottabad",
    summary:
      "Software company behind Sehatyar, a hospital management and telehealth platform. I build its AI features.",
    points: [
      "Sehat Scan: a 30-second camera check of heart rate, breathing and blood pressure before a video consultation, built with the Sehatyar team, with the signal processing written from scratch in TypeScript.",
      "Trained blood-pressure models on 150 patients. On 23 patients the models had never seen, diastolic error fell from 20.5 to 10.3 mmHg.",
      "A clinical copilot demo on Google's MedGemma: 20 AI endpoints where rule engines make the decision and a clinician signs off every draft.",
    ],
    projects: ["sehat-scan", "sehatyar-clinical-copilot"],
  },
  {
    when: "2026",
    role: "Backend AI Engineer, Intern",
    org: "FlyRank AI",
    where: "Remote",
    summary:
      "Backend track of the FlyRank internship: assessed weekly builds, ending in a usage metering and billing engine.",
    points: [
      "Metering engine that records each usage event once, even when a request is retried, and stops customers at their plan limit. 31 tests.",
      "An LLM triage endpoint that treats model output as untrusted: validate, one repair attempt, then quarantine.",
    ],
    projects: ["usage-metering-billing"],
  },
  {
    when: "2025 — 2026",
    role: "Co-founder, lead developer",
    org: "Zero Point Intel",
    orgUrl: "https://www.zeropointintel.com",
    where: "Remote",
    summary:
      "Product studio I co-founded. I led the builds and ran the pilot of our own WhatsApp sales agent.",
    points: [
      "Rabta AI: a WhatsApp sales agent in pilot with a retail client. 52 tools, 377 tests, deploys gated on a passing test run.",
      "From Tribe: led a team of three building a multi-vendor marketplace for European craft brands.",
      "Acreon: satellite crop-risk monitoring for food buyers, now in its research phase.",
    ],
    projects: ["rabta-ai", "from-tribe", "acreon"],
  },
  {
    when: "2024 — Now",
    role: "Freelance developer",
    org: "Independent",
    where: "Remote",
    summary:
      "Custom web and software projects for clients abroad, from scoping to delivery.",
  },
];

export interface Credential {
  when: string;
  title: string;
  issuer: string;
}

// CONFIRM: the CV gives 2026 for the degree; the degree may still be in progress.
export const education: Credential[] = [
  { when: "2026", title: "BS Cybersecurity", issuer: "GIK Institute (GIKI), Topi" },
  {
    when: "2022",
    title: "HSSC, Pre-Engineering",
    issuer: "Abbottabad Public School",
  },
];

export const certifications: Credential[] = [
  {
    when: "Sep 2026",
    title: "Building AI Agents and Agentic Workflows Specialization",
    issuer: "IBM",
  },
  { when: "Sep 2026", title: "Google AI Essentials Specialization", issuer: "Google" },
  {
    when: "Jun 2026",
    title: "Google Security Operations: SOAR Analyst",
    issuer: "Google",
  },
  {
    when: "May 2024",
    title: "Oracle Certified AI Foundations Associate",
    issuer: "Oracle",
  },
  { when: "May 2024", title: "Kali Linux", issuer: "Coursera" },
  // The CV gives no date for this one, so none is shown.
  { when: "", title: "Claude Code 101", issuer: "Anthropic" },
];

/**
 * Security training from the degree and the certificates above, as listed on
 * the CV. Kept apart from `skills` because no public project demonstrates it.
 */
export const securityTraining = [
  "Network security",
  "Malware analysis",
  "Kali Linux",
  "Nmap",
  "Burp Suite",
  "MITRE ATT&CK",
  "NIST frameworks",
  "Google Chronicle (SOAR)",
];

export interface SkillArea {
  area: string;
  /** Names as they appear in lib/brand-icons.ts where an icon exists. */
  tools: string[];
  /** Project slugs where this can be checked. */
  provenIn: string[];
}

/**
 * Every tool below appears in a repository manifest or the CV, and every row
 * links to work where it was used. No tool is listed on trust alone.
 */
export const skills: SkillArea[] = [
  {
    area: "Agents and LLMs",
    tools: ["LangGraph", "Gemini", "Tool calling", "Human-in-the-loop", "Evaluation sets", "MedGemma"],
    provenIn: ["rabta-ai", "sehatyar-clinical-copilot"],
  },
  {
    area: "ML and signals",
    tools: ["scikit-learn", "NumPy", "Signal processing", "Model export to TypeScript"],
    provenIn: ["sehat-scan"],
  },
  {
    area: "Backend",
    tools: ["Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "SQLAlchemy"],
    provenIn: ["rabta-ai", "usage-metering-billing", "cybersecurity-incident-management-system"],
  },
  {
    area: "Frontend",
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    provenIn: ["sehat-scan", "cybersecurity-incident-management-system"],
  },
  {
    area: "Shipping",
    tools: ["Docker", "GitHub Actions", "Linux", "Caddy"],
    provenIn: ["rabta-ai"],
  },
  {
    area: "Security",
    tools: ["JWT auth", "Role-based access", "Injection testing", "Security headers"],
    provenIn: ["cybersecurity-incident-management-system"],
  },
];

/** The three working rules shown on the home page. Each one is tied to code. */
export const rules = [
  {
    title: "Rules decide. The model explains.",
    body: "In the clinical copilot, a claim's status comes from a rule engine. The model only writes the reason in plain language.",
    project: "sehatyar-clinical-copilot",
  },
  {
    title: "Facts come from the database.",
    body: "Rabta's sales agent reads prices and stock through tool calls, and a guardrail checks every reply against the catalogue before it is sent.",
    project: "rabta-ai",
  },
  {
    title: "No signal, no number.",
    body: "Sehat Scan runs five quality checks on the camera signal. If one fails, it shows nothing instead of a guess.",
    project: "sehat-scan",
  },
] as const;
