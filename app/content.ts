export const profile = {
  name: "Ján Ďuriš",
  shortName: "Janko",
  title: "QA Automation & Platform Engineer",
  headline: "I make releases reliable — from the test suite to the pipeline to the infrastructure it runs on.",
  message:
    "I work across test automation, CI/CD and the infrastructure underneath: stabilising flaky E2E suites, building pipelines and quality gates, and running small self-hosted services with Docker, Cloudflare and proper monitoring.",
  stack: "Playwright, TypeScript, Python, GitHub Actions, Docker, Linux, Cloudflare, Prometheus/Grafana",
  location: "Zlín, Czechia",
  availability: "Available from 15 January 2027 for QA Automation and Platform/DevOps roles (remote CZ/EU or hybrid Brno/Prague) and freelance projects",
  proofItems: [
    { value: "4+ years", label: "in QA, from enterprise software to e-commerce" },
    { value: "7 open-source tools", label: "tests, CI tools and demos on GitHub" },
    { value: "13 articles", label: "on release decisions, on-call and QA" },
    { value: "Self-hosted platform", label: "Linux, Docker, Cloudflare, Grafana — configs public" },
  ],
  email: "duris.janko@tutanota.com",
  linkedin: "https://www.linkedin.com/in/jduris/",
  github: "https://github.com/JankoD84",
  upwork: "https://www.upwork.com/freelancers/~0198692795e824559b",
  payhip: "https://payhip.com/dulvarn",
};

export const navigation = [
  { label: "Projects", href: "/projects" },
  { label: "Platform", href: "/platform" },
  { label: "Experience", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Hire", href: "/#hire" },
  { label: "Contact", href: "/contact" },
];

export const platform = {
  intro: "The self-hosted platform I run for my own projects: internal Git and CI, databases, monitoring and alerting — with no inbound web ports on the host. Every config is public and sanitized.",
  repoUrl: "https://github.com/JankoD84/vps-platform",
  cards: [
    {
      title: "Zero-trust edge",
      status: "In use",
      text: "Cloudflare Tunnel holds an outbound connection; UFW denies all inbound traffic except rate-limited SSH. Cloudflare Access protects Git and Grafana and requires a service token for metrics ingestion; Uptime Kuma uses its own authentication.",
      tags: ["Cloudflare Tunnel", "Cloudflare Access", "Caddy", "UFW"],
      path: "/blob/main/stacks/edge/compose.yml",
    },
    {
      title: "Locked-down metrics ingestion",
      status: "In use",
      text: "Other servers push metrics with Grafana Alloy. The endpoint needs a Cloudflare Access service token and only accepts POST /api/v1/write — a leaked token cannot read data.",
      tags: ["Grafana Alloy", "Prometheus", "Cloudflare Access"],
      path: "/blob/main/config/caddy/Caddyfile",
    },
    {
      title: "Monitoring & alerting with runbooks",
      status: "In use",
      text: "Prometheus, node-exporter, cAdvisor and Grafana. Host and container alerts go to Telegram, each linked to a runbook.",
      tags: ["Prometheus", "Grafana", "cAdvisor", "Telegram"],
      path: "/tree/main/docs/runbooks",
    },
    {
      title: "Backups that are actually restored",
      status: "In use",
      text: "pg_dump to versioned off-site object storage with SHA-256 checks, plus a weekly automated restore into an isolated, network-less container. In use on a separate database server; rollout to this host is Planned.",
      tags: ["PostgreSQL", "rclone"],
      path: "/blob/main/scripts/pg-restore-verify.sh",
    },
    {
      title: "Self-hosted Git & CI",
      status: "In use",
      text: "Forgejo with a self-hosted runner that reaches Docker only through a filtering socket proxy. GitHub Actions stays the primary CI for pull-request quality gates.",
      tags: ["Forgejo", "GitHub Actions", "Docker"],
      path: "/blob/main/stacks/git/compose.yml",
    },
    {
      title: "Host hardening",
      status: "In use",
      text: "Key-only SSH without root login, fail2ban, unattended upgrades, segmented Docker networks with an internal-only data network.",
      tags: ["Linux", "SSH", "fail2ban", "Docker"],
      path: "/tree/main/host",
    },
    {
      title: "Infrastructure as Code",
      status: "Planned",
      text: "Next: Cloudflare DNS, Tunnel and Access as OpenTofu code, and the host baseline as an Ansible playbook.",
      tags: ["OpenTofu", "Ansible"],
      path: "/blob/main/iac/README.md",
    },
    {
      title: "CI for the infrastructure repo",
      status: "In use",
      text: "Every pull request is validated: docker compose config, promtool, caddy validate, alloy fmt, shellcheck and gitleaks.",
      tags: ["GitHub Actions", "promtool", "shellcheck", "gitleaks"],
      path: "/blob/main/.github/workflows/validate.yml",
    },
  ],
};

export const footerNavigation = [
  { label: "About", href: "/about" },
  { label: "CV", href: "/cv" },
  { label: "Skills", href: "/skills" },
  { label: "Sponsors", href: "/sponsors" },
];

export const mobileOnlyNavigation = [
  { label: "CV", href: "/cv" },
];

export const openTo = [
  "QA Automation Engineer / SDET roles",
  "Platform / DevOps Engineer roles (CI/CD, infrastructure as code, observability)",
  "Release engineering and CI/CD quality roles",
  "Remote (Czechia / EU) or hybrid Brno / Prague",
  "Freelance: flaky tests, CI diagnosis, release risk and AI app audits",
];

export const releaseSignal = {
  repository: "sample-release",
  ciChecks: "Passed",
  coverage: "84%",
  risk: "Medium",
  decision: "Conditional GO",
  title: "Release Readiness Snapshot",
  note: "A visual representation of release quality thinking, not a production metric.",
  pipeline: ["PR", "CI", "Tests", "Risk", "Decision"],
  badges: ["Passed", "Medium Risk", "Conditional GO"],
};

export const signalBar = [
  {
    title: "QA Foundation",
    description:
      "4+ years across enterprise software, broker web apps and e-commerce platforms.",
  },
  {
    title: "Automation Direction",
    description:
      "Python, Robot Framework, Selenium, Playwright / TypeScript automation focus, API testing and CI test workflows.",
  },
  {
    title: "Release Quality",
    description:
      "Risk-based QA, regression planning, release validation and go/no-go thinking.",
  },
  {
    title: "Product Builder",
    description:
      "Building Dulvarn, QA audit tools, internal systems and web products.",
  },
];

export const featuredProof = [
  {
    title: "QA Experience",
    description: "4+ years across SolarWinds, Flowio and Baťa.",
  },
  {
    title: "Product Builder",
    description: "Building Dulvarn, Dulvarn Tools and Wildcode systems.",
  },
  {
    title: "Automation Direction",
    description:
      "Python, Robot Framework, Selenium, Playwright / TypeScript automation focus, API testing and CI/CD quality checks.",
  },
];

export const about = [
  "I’m Janko, a QA engineer with 4+ years of experience in software testing. My IT career started with a Software Development Academy tester course and continued with my first major QA Engineer role at SolarWinds.",
  "Since then, I’ve worked across enterprise software, broker web applications and e-commerce/internal business platforms. I’m now focused on QA automation, release quality, CI/CD quality checks and AI-assisted engineering workflows.",
  "I currently work as a QA Engineer at Baťa and build Dulvarn — a release control system designed to help teams understand release risk before shipping.",
];

export const capabilities = [
  {
    title: "Manual & Exploratory QA",
    description:
      "Real testing mindset, edge cases, regression thinking, bug reporting, acceptance criteria and practical QA workflows.",
  },
  {
    title: "Test Automation",
    description:
      "Python, Robot Framework, Selenium, Playwright / TypeScript automation focus, API testing and maintainable regression automation.",
  },
  {
    title: "Release Risk Analysis",
    description:
      "Reviewing PR scope, test signals, CI/CD status, risky changes, regression impact and release readiness.",
  },
  {
    title: "QA Process Improvement",
    description:
      "Cleaner test strategy, better test cases, stronger bug reports, test planning and risk-based validation.",
  },
  {
    title: "Internal Tools & Web Apps",
    description:
      "Building practical tools with Next.js, FastAPI, PostgreSQL, Redis, Docker, Vercel, Cloudflare and Hetzner VPS.",
  },
  {
    title: "AI-Assisted Engineering",
    description:
      "Using AI, local LLMs, Ollama and agent workflows for analysis, documentation, debugging, planning and internal automation.",
  },
];

/* Ordered by priority: highlights most relevant first; tools split into core (shown always) and also used. */
export const workHistory = [
  {
    title: "QA Engineer",
    company: "Bata Group",
    date: "Jan 2025 – Present",
    location: "Zlín, Czechia · Hybrid",
    status: "Current",
    description:
      "Current QA role focused on the quality and reliability of e-commerce, internal business platforms and connected third-party systems. Work includes manual testing, regression testing, mobile testing, test cases, QA workflows, release validation, bug reporting and a growing automation focus with Python, Robot Framework, Playwright and TypeScript.",
    highlights: [
      "Automation testing support with Python, Robot Framework, Playwright and TypeScript",
      "Release validation and bug reporting",
      "E-commerce QA",
      "3rd party integrations testing",
      "CRM and OMS validation",
      "Internal business platform testing",
      "Manual and regression testing",
      "Mobile testing and test cases",
      "Jira and Confluence QA workflows",
    ],
    tools: {
      core: [
        "Playwright",
        "TypeScript",
        "Python",
        "Robot Framework",
        "Automation testing",
        "E-commerce QA",
        "Regression testing",
      ],
      also: [
        "3rd party integrations",
        "CRM",
        "OMS",
        "Mobile testing",
        "Test cases",
        "Manual QA",
        "Bug reporting",
        "Jira",
        "Confluence",
        "Vinculum",
        "Radial",
        "Orob",
        "ORCE",
        "Jakala",
      ],
    },
  },
  {
    title: "Manual Tester",
    company: "Flowio",
    date: "Feb 2024 – Jan 2025",
    location: "Slovakia · Hybrid",
    status: "QA role",
    description:
      "Manual testing role focused on a web application for a broker company. Work included test case writing, PostgreSQL-related validation, manual testing, bug reporting and regression checks.",
    highlights: [
      "Web application testing",
      "PostgreSQL validation",
      "Test case writing",
      "Regression checks",
      "Manual testing",
      "Bug reporting",
    ],
    tools: {
      core: [
        "PostgreSQL",
        "Regression testing",
        "Test cases",
      ],
      also: [
        "Manual testing",
        "Bug reporting",
      ],
    },
  },
  {
    title: "QA Engineer",
    company: "SolarWinds",
    date: "Jan 2022 – Jan 2024",
    location: "Brno, Czechia · Hybrid",
    status: "First QA role",
    description:
      "First major IT/QA role after completing tester training. Worked in an enterprise software environment and built a practical QA foundation across licensing flows, support-case workflows, tenant management, mobile testing, release process handling, builds and QA validation.",
    highlights: [
      "Release process handling",
      "Support of existing automation workflows",
      "Azure DevOps / ADO pipelines",
      "TeamCity builds handling",
      "Automation parameter editing",
      "NetSuite license creation and testing",
      "Salesforce Cloud support cases handling and testing",
      "Tenant creation and editing",
      "SQL",
      "Manual and regression testing",
      "Mobile testing",
      "Bug reporting",
      "C# exposure in a QA context",
      "QA process foundation",
      "VS Code usage",
    ],
    tools: {
      core: [
        "Automation testing",
        "ADO pipelines",
        "TeamCity",
        "Release process",
        "SQL",
      ],
      also: [
        "Existing automation workflow support",
        "Automation parameter editing",
        "NetSuite",
        "Salesforce Cloud",
        "Regression testing",
        "Manual testing",
        "Mobile testing",
        "C#",
        "Jira",
        "Confluence",
        "Bug reporting",
        "VS Code",
      ],
    },
  },
  {
    title: "Freelance",
    company: "Self-employed",
    date: "Dec 2021 – Mar 2022",
    location: "Trnava Region, Slovakia",
    status: "Transition",
    description:
      "Short freelance period focused on Linux desktop and technical troubleshooting while transitioning into IT and software testing.",
    highlights: [
      "Technical troubleshooting",
      "Linux desktop",
      "Early IT transition period",
    ],
    tools: {
      core: [
        "Linux Desktop",
        "Troubleshooting",
      ],
      also: [
        "Technical support",
      ],
    },
  },
];

export const education = [
  {
    school: "Software Development Academy",
    program: "Software tester / Quality Assurance",
    date: "Nov 2021 – Mar 2022",
    description:
      "Testing-focused training that started Janko's transition into IT. Covered software testing fundamentals, Quality Assurance basics, test case writing, MySQL and practical tester preparation.",
    skills: [
      "Quality Assurance",
      "Software testing fundamentals",
      "Test cases",
      "MySQL",
      "Testing mindset",
    ],
  },
  {
    school: "ZSPŠ Trnava",
    program: "Technical / engineering-oriented education",
    date: "Sep 2000 – May 2005",
    description:
      "Technical secondary education that supported practical technical thinking before the later transition into IT and Quality Assurance.",
    skills: [],
  },
];


export const beforeIt = {
  intro:
    "Before moving into IT in 2021 I spent 16 years in sales and technical roles, which is why I'm comfortable talking to business stakeholders, not just engineers.",
  roles: [
    { title: "Technology Specialist", company: "Lignofer s.r.o.", date: "Jun 2017 – Dec 2021" },
    { title: "Sales Manager", company: "JK Logistika a.s.", date: "Oct 2016 – Apr 2017" },
    { title: "Sales Manager", company: "Schmachtl SK spol. s r.o.", date: "Jan 2016 – Oct 2016" },
    { title: "Sales Manager", company: "Lignofer s.r.o.", date: "Jun 2005 – Jan 2016" },
  ],
};

export const certifications = [
  { title: "Software Tester – course certificate", issuer: "Software Development Academy", year: "2022" },
  { title: "Python AI Developer", issuer: "Mimo", year: "2024" },
  { title: "Python", issuer: "Mimo", year: "2024" },
  { title: "Cybersecurity", issuer: "Simplilearn", year: "2024" },
];

export const focusAreas = [
  {
    title: "Test automation",
    description:
      "Playwright and API suites a team can trust: no fixed sleeps, isolated test data, contracts checked on every response.",
    repos: ["flaky-playwright-lab", "api-tests-pytest-demo"],
  },
  {
    title: "CI/CD and release quality",
    description:
      "Quality gates that block what matters, pipelines that don't lie, and an explicit GO / CONDITIONAL GO / NO-GO for each release.",
    repos: ["release-ready", "gates-doctor", "dependabot-tamer"],
  },
  {
    title: "Platform & ops tooling",
    description:
      "Small, boring tools that keep on-call calm: fair rotas, expiry warnings, scripts that run in CI every day.",
    repos: ["oncall-rota", "expiry-radar"],
  },
];

export const openSource = [
  {
    name: "flaky-playwright-lab",
    group: "Test automation",
    description: "Three classic flaky Playwright patterns, how to reproduce them under load, and the fix for each.",
    tags: ["Playwright", "TypeScript", "GitHub Actions"],
    featured: true,
  },
  {
    name: "api-tests-pytest-demo",
    group: "Test automation",
    description: "Production-style API tests in Python and pytest: JSON Schema contracts, auth, negative cases, idempotency and timeouts. Runs locally or in Docker.",
    tags: ["Python", "pytest", "FastAPI", "Docker"],
    featured: true,
  },
  {
    name: "release-ready",
    group: "CI/CD and release quality",
    description: "GitHub Action that gives every pull request a GO, CONDITIONAL GO or NO-GO verdict, plus release notes.",
    tags: ["GitHub Actions", "Python"],
    featured: true,
  },
  {
    name: "gates-doctor",
    group: "CI/CD and release quality",
    description: "Audits a GitHub repository's quality gates in one command: branch protection, required checks, CODEOWNERS.",
    tags: ["GitHub", "Python", "CLI"],
    featured: false,
  },
  {
    name: "dependabot-tamer",
    group: "CI/CD and release quality",
    description: "Turns a flood of Dependabot pull requests into grouped, scheduled updates.",
    tags: ["Dependabot", "Python"],
    featured: false,
  },
  {
    name: "oncall-rota",
    group: "Ops tooling",
    description: "Fair on-call schedule that respects PTO and holidays, with iCal and JSON output.",
    tags: ["SRE", "Python"],
    featured: false,
  },
  {
    name: "expiry-radar",
    group: "Ops tooling",
    description: "Warns before TLS certificates, domains and tokens expire. Runs daily in CI.",
    tags: ["SRE", "Python"],
    featured: false,
  },
];

/* Writing on CoderLegion, grouped by series in reading order. Titles and dates as published. */
export type Article = { title: string; summary: string; url: string; date: string; part?: number; featured?: boolean };

export const writingGroups: Array<{ topic: string; intro: string; articles: Article[] }> = [
  {
    topic: "Release Decisions",
    intro: "Green is a pipeline state. Evidence is a release decision.",
    articles: [
      {
        title: "A Green Pipeline Is Not a Release Decision",
        summary: "Why a passing CI run is a pipeline state, not a release decision, and what evidence a release actually needs.",
        url: "https://coderlegion.com/35947/a-green-pipeline-is-not-a-release-decision",
        date: "24 Nov 2026",
        featured: true,
      },
    ],
  },
  {
    topic: "Beyond Green CI",
    intro: "Release readiness, evidence, risk, ownership, and the decisions that happen after the pipeline turns green.",
    articles: [
      {
        title: "CI is green. Your release may still be risky.",
        summary: "The risks a green CI run does not cover.",
        url: "https://coderlegion.com/25303/ci-is-green-your-release-may-still-be-risky",
        date: "24 Aug 2026",
        part: 1,
      },
      {
        title: "CI Is Green. What Could Still Go Wrong?",
        summary: "Failure modes that slip past a green pipeline.",
        url: "https://coderlegion.com/25304/ci-is-green-what-could-still-go-wrong",
        date: "24 Aug 2026",
        part: 2,
      },
      {
        title: "Your Tests Passed. That Still Doesn't Mean You Should Release.",
        summary: "Passing tests answer one question; a release decision needs several more.",
        url: "https://coderlegion.com/25305/your-tests-passed-that-still-doesnt-mean-you-should-release",
        date: "24 Aug 2026",
        part: 3,
      },
      {
        title: "Who Actually Owns the Release Decision?",
        summary: "Separating who runs the pipeline from who is accountable for shipping.",
        url: "https://coderlegion.com/25600/who-actually-owns-the-release-decision",
        date: "28 Aug 2026",
        part: 4,
        featured: true,
      },
      {
        title: "Release Gates Should Be Risk-Based, Not Checklist-Based",
        summary: "Why gates should follow the risk of the change instead of a fixed checklist.",
        url: "https://coderlegion.com/26542/release-gates-should-be-risk-based-not-checklist-based",
        date: "9 Sep 2026",
        part: 5,
        featured: true,
      },
    ],
  },
  {
    topic: "On-call Without Panic",
    intro: "For developers new to on-call: triage without guessing, updates people read, and templates for your runbooks.",
    articles: [
      {
        title: "The First 5 Minutes of On-call: What I Check Before I Open the Code",
        summary: "The order I work through when the pager goes off, and why the code comes last.",
        url: "https://coderlegion.com/35672/the-first-5-minutes-of-on-call-what-i-check-before-i-open-the-code",
        date: "22 Nov 2026",
        featured: true,
      },
    ],
  },
  {
    topic: "From QA to DevOps / Release Engineering",
    intro: "Going beyond testing: how software moves from CI/CD and environments to deployment, observability and production.",
    articles: [
      {
        title: "What Happens After QA Says 'Passed'?",
        summary: "What a QA pass means for the release, and what it does not.",
        url: "https://coderlegion.com/25760/what-happens-after-qa-says-passed",
        date: "29 Aug 2026",
        part: 1,
      },
      {
        title: "A Failed Test Is a Clue, Not a Diagnosis",
        summary: "Treating a red test as the start of an investigation, not its conclusion.",
        url: "https://coderlegion.com/26540/a-failed-test-is-a-clue-not-a-diagnosis",
        date: "8 Sep 2026",
        part: 2,
      },
    ],
  },
  {
    topic: "How I'm Building a SaaS",
    intro: "Building Dulvarn in public alongside a full-time job: product decisions, architecture, pricing, mistakes and trade-offs.",
    articles: [
      {
        title: "How a QA Problem Turned Into the SaaS I'm Building",
        summary: "The release-decision problem behind Dulvarn.",
        url: "https://coderlegion.com/25761/how-a-qa-problem-turned-into-the-saas-im-building",
        date: "29 Aug 2026",
        part: 1,
      },
      {
        title: "The Unseen Work Behind Building a SaaS",
        summary: "What building a product alone actually involves beyond the code.",
        url: "https://coderlegion.com/26541/the-unseen-work-behind-building-a-saas",
        date: "9 Sep 2026",
        part: 2,
      },
    ],
  },
  {
    topic: "My QA Journey",
    intro: "From early curiosity to QA engineering, automation, CI/CD and release engineering, including the mistakes along the way.",
    articles: [
      {
        title: "How I Got Into QA — And Why I Stayed",
        summary: "From sales and technical roles to software testing.",
        url: "https://coderlegion.com/25759/how-i-got-into-qa-and-why-i-stayed",
        date: "29 Aug 2026",
        part: 1,
      },
      {
        title: "What I Wish I Knew When I Started in QA",
        summary: "Lessons I would give myself on day one as a tester.",
        url: "https://coderlegion.com/26539/what-i-wish-i-knew-when-i-started-in-qa",
        date: "8 Sep 2026",
        part: 2,
      },
    ],
  },
];

export const allArticles = writingGroups.flatMap((group) => group.articles);
export const featuredArticles = allArticles.filter((article) => article.featured);

export const services: {
  title: string;
  price: string;
  duration: string;
  description: string;
  includes: string[];
  url?: string;
  tiers?: { name: string; price: string }[];
  cta?: { label: string; href: string; external?: boolean };
}[] = [
  {
    title: "Flaky Playwright & CI diagnosis",
    price: "from $149",
    duration: "fixed-price on Upwork",
    tiers: [
      { name: "Diagnosis", price: "$149" },
      { name: "Fix", price: "$690" },
      { name: "Fix + CI hardening", price: "$990" },
    ],
    cta: { label: "Book on Upwork", href: profile.upwork, external: true },
    description: "For suites that fail randomly or only in CI.",
    includes: [
      "Diagnosis of your flakiest tests, with the cause for each",
      "Fixes delivered as small pull requests",
      "CI tuned: workers, shards, timeouts, retries",
      "A short report so the problems don't come back",
    ],
  },
  {
    title: "AI App Audit",
    price: "from $490",
    duration: "fixed-price on Upwork",
    description: "For teams shipping LLM features without a test strategy.",
    tiers: [
      { name: "Quick review", price: "$490" },
      { name: "Full audit", price: "$1,290" },
      { name: "Audit + test suite", price: "$1,790" },
    ],
    includes: [
      "Review of prompts, tool calls and failure handling",
      "Checks for prompt injection and data leakage",
      "Evaluation and regression test plan for AI features",
      "Ranked list of risks with concrete fixes",
    ],
    cta: { label: "Book on Upwork", href: profile.upwork, external: true },
  },
  {
    title: "Release risk audit",
    price: "from €249",
    url: "https://tools.dulvarn.com/",
    duration: "about 1 week",
    description: "For teams that ship on a green build and hope.",
    includes: [
      "Review of quality gates, CI cost and release process",
      "Rollback and migration safety check",
      "PDF with the top 5 actions, ranked by risk",
      "45-minute walkthrough call",
    ],
  },
];

export const projects = [
  {
    title: "Dulvarn — Release Control & QA Intelligence",
    status: "Beta (invite-only)",
    url: "https://www.dulvarn.com/",
    problem:
      "Teams often ship with scattered QA signals, unclear release risk and too much decision-making hidden in chat or habit.",
    built:
      "A release quality system for PR signals, CI/CD status, QA guard gates, regression impact and human-reviewed release decisions.",
    proves:
      "QA domain expertise, release risk modeling, product thinking, full-stack SaaS building and founder ownership.",
    tags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "GitHub",
      "CI/CD",
      "QA workflows",
      "Release Control",
    ],
    role: "Founder, product owner, QA domain designer and builder.",
    currentStatus: "Beta / in progress.",
    nextStep: "Public demo, GitHub workflow integration and practical release risk workflows.",
  },
  {
    title: "Dulvarn Tools — Productized QA Workflows",
    status: "Beta",
    url: "https://tools.dulvarn.com/",
    problem:
      "QA improvements are often useful but hard to package into repeatable audits, templates and lightweight workflows.",
    built:
      "Practical QA tools and templates for release risk scoring, GitHub QA gates, audit workflows and QA process improvement.",
    proves:
      "The ability to turn QA knowledge into products, practical deliverables, monetizable workflows and useful tooling.",
    tags: [
      "QA Audits",
      "Templates",
      "GitHub Actions",
      "Release Risk",
      "Productized Services",
    ],
    role: "Creator of QA productized workflows and templates.",
    currentStatus: "Live / in progress.",
    nextStep: "Add clearer product pages, payment flow and sample outputs.",
  },
  {
    title: "Wildcode Studio — Internal Builder Hub",
    status: "Internal",
    problem:
      "Experiments, infrastructure notes and product ideas need a reliable place to become maintainable systems instead of loose files.",
    built:
      "An internal development hub for experiments, automation tools, infrastructure, AI workflows, product prototypes and operational documentation.",
    proves:
      "Engineering organization, internal systems thinking, infrastructure ownership and disciplined product experimentation.",
    tags: [
      "Internal Tools",
      "Infrastructure",
      "Docs",
      "Automation",
      "Product Development",
    ],
    role: "Builder and maintainer of internal systems, docs and workflows.",
    currentStatus: "Internal.",
    nextStep: "Improve documentation, automation and operational structure.",
  },
  {
    title: "Autonomous Agent System / Multi-Agent AI",
    status: "Internal",
    problem:
      "AI-assisted engineering needs structure, approvals and review paths before it can support real development work responsibly.",
    built:
      "Internal AI and agent workflow systems for task execution, approvals, orchestration, security review, documentation and engineering support.",
    proves:
      "AI-assisted engineering, workflow orchestration, backend/API experimentation and human-in-the-loop governance.",
    tags: [
      "FastAPI",
      "Agents",
      "Workflows",
      "Local LLMs",
      "Ollama",
      "Automation",
      "Governance",
    ],
    role: "Builder and experiment owner.",
    currentStatus: "Internal / experimental.",
    nextStep: "Stabilize workflows, approvals and practical engineering use cases.",
  },
];

export const websites = [
  {
    title: "Dulvarn",
    url: "https://www.dulvarn.com/",
    type: "B2B SaaS / Release quality platform",
    status: "Beta (invite-only)",
    description:
      "Release risk control for QA and engineering teams. Focused on PR signals, CI/CD status, regression impact, human-reviewed release decisions and practical QA workflows.",
    proof: [
      "SaaS product thinking",
      "QA domain expertise",
      "Release control positioning",
      "Full-stack product building",
    ],
    tags: ["Dulvarn", "Release Control", "QA Intelligence", "CI/CD", "SaaS"],
  },
  {
    title: "Dulvarn Tools",
    url: "https://tools.dulvarn.com/",
    type: "QA tools / Templates / Productized workflows",
    status: "Beta",
    description:
      "Practical QA checklists, kits and developer tools, sold via Payhip at payhip.com/dulvarn.",
    proof: [
      "Ability to productize QA knowledge",
      "Practical tooling mindset",
      "Monetizable QA deliverables",
      "Release risk and QA audit thinking",
    ],
    tags: [
      "QA Tools",
      "GitHub Actions",
      "Release Risk",
      "Templates",
      "Audit Workflows",
    ],
  },
  {
    title: "Personal Website",
    url: "https://janduris.vercel.app/",
    type: "Personal portfolio",
    status: "Live",
    description:
      "This site: experience, open-source tools, writing and services, built with Next.js and deployed on Vercel.",
    proof: [
      "Personal positioning",
      "Frontend deployment",
      "Clear technical communication",
      "Vercel-based delivery",
    ],
    tags: ["Next.js", "Vercel", "Portfolio", "Personal Brand"],
  },
];

export const skills = [
  {
    category: "QA & Testing",
    practicalUse:
      "Finding bugs, validating releases, improving test coverage and helping teams ship with fewer surprises.",
    capabilities: [
      "Manual testing",
      "Exploratory testing",
      "Regression testing",
      "E-commerce QA",
      "Internal business platform testing",
      "3rd party integrations testing",
      "CRM testing",
      "OMS testing",
      "Mobile testing",
      "Bug reporting",
      "Test cases",
      "Acceptance criteria",
      "QA workflows",
      "Risk-based testing",
      "Release validation",
    ],
  },
  {
    category: "Automation",
    practicalUse:
      "Building regression checks, reducing repeated manual work and making test suites easier to maintain.",
    capabilities: [
      "Playwright",
      "TypeScript",
      "Python",
      "pytest",
      "Robot Framework",
      "Selenium",
      "Automation testing",
      "API testing",
      "Test data handling",
      "Regression automation",
      "CI test runs",
      "Test stability",
      "Maintainable test suites",
    ],
  },
  {
    category: "CI/CD & DevOps",
    practicalUse:
      "Pipelines that tell the truth: quality gates that block what matters, containerised test runs and release automation.",
    capabilities: [
      "GitHub Actions",
      "CI/CD",
      "GitHub",
      "Docker",
      "docker compose",
      "Quality gates",
      "Release automation",
      "TeamCity",
      "Azure DevOps pipelines",
      "Bash",
      "Linux",
    ],
  },
  {
    category: "E-commerce / Business Systems",
    practicalUse:
      "Testing connected business flows across commerce, CRM, OMS, licensing, tenant and support-case systems.",
    capabilities: [
      "CRM",
      "OMS",
      "Vinculum",
      "Radial",
      "Orob",
      "ORCE",
      "Jakala",
      "NetSuite",
      "Salesforce Cloud",
      "Tenant management",
      "License creation/testing",
      "Support cases handling/testing",
    ],
  },
  {
    category: "Engineering Tools",
    practicalUse:
      "Working with everyday engineering, release, build and delivery tools used around QA workflows.",
    capabilities: [
      "Jira",
      "Confluence",
      "VS Code",
      "SQL",
      "PostgreSQL",
      "C# (QA exposure)",
      "Linux / Fedora / Ubuntu",
    ],
  },
  {
    category: "Engineering Stack",
    practicalUse:
      "Building and deploying small products, internal tools, SaaS prototypes and QA-focused web applications.",
    capabilities: [
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "GitHub",
      "Vercel",
      "Cloudflare",
      "Hetzner VPS",
      "API integrations",
      "Stripe basics",
      "Webhooks",
    ],
  },
  {
    category: "AI / Internal Tools",
    practicalUse:
      "Using AI as a practical accelerator for analysis, documentation, debugging, planning and internal workflow automation.",
    capabilities: [
      "AI-assisted engineering",
      "Prompt-driven development",
      "Local LLM testing",
      "Ollama",
      "Multi-agent workflows",
      "Autonomous agent systems",
      "QA intelligence tooling",
      "Release decision support",
      "Documentation automation",
    ],
  },
  {
    category: "Product / Founder",
    practicalUse:
      "Turning real QA problems into tools, workflows, templates and productized services.",
    capabilities: [
      "Dulvarn",
      "Wildcode Studio",
      "Release control",
      "QA audits",
      "QA templates",
      "B2B SaaS thinking",
      "Internal dev hub",
      "Product roadmap thinking",
      "Monetization planning",
    ],
  },
];

export const languages = [
  { language: "Slovak", level: "Native" },
  { language: "Czech", level: "Native" },
  { language: "English", level: "Advanced" },
  { language: "German", level: "Basics" },
];

export const proofExamples = [
  {
    title: "Work",
    description:
      "Baťa, Flowio and SolarWinds experience across e-commerce, broker web application and enterprise software QA.",
  },
  {
    title: "Product",
    description:
      "Dulvarn and Dulvarn Tools show the ability to turn QA problems into product concepts and working web properties.",
  },
  {
    title: "Engineering",
    description:
      "Hands-on work with Next.js, FastAPI, PostgreSQL, Redis, Docker, Vercel, Cloudflare, Hetzner VPS and Linux workflows.",
  },
  {
    title: "Automation",
    description:
      "Growing automation direction with Python, Robot Framework, Selenium, Playwright, TypeScript, API testing and CI/CD quality checks.",
  },
];

export const proofOfWork = [
  {
    title: "Real QA background",
    description:
      "Enterprise software, broker web application and e-commerce/internal platform QA experience.",
  },
  {
    title: "Automation direction",
    description:
      "Growing automation practice with Python, Robot Framework, Selenium, Playwright / TypeScript automation focus, API testing and CI test workflows.",
  },
  {
    title: "Product building",
    description:
      "Dulvarn, Dulvarn Tools and Wildcode systems show the ability to turn QA problems into working products and tools.",
  },
  {
    title: "Engineering ownership",
    description:
      "Hands-on work with web apps, APIs, databases, deployment, infrastructure, documentation and AI-assisted workflows.",
  },
];

export const beyondTheWork = {
  intro: [
    "I’m not only interested in testing software — I’m interested in understanding systems.",
    "QA taught me to look for weak spots, edge cases and hidden risks. Product building taught me to turn those observations into tools, workflows and clearer decisions.",
    "Outside of work, I’m a curious builder who likes learning, simplifying complex problems and creating practical systems that help people work with more confidence.",
  ],
  cards: [
    {
      title: "Systems thinker",
      description:
        "I like understanding how things work, where they break and how to make them more reliable.",
    },
    {
      title: "Practical builder",
      description:
        "I prefer useful tools, clear workflows and small improvements that create real value.",
    },
    {
      title: "Continuous learner",
      description:
        "My current focus is growing deeper in QA automation, release quality and AI-assisted engineering.",
    },
  ],
};

export const buildingToward = [
  "Stronger automation engineering",
  "Better release quality workflows",
  "Practical QA tooling",
  "CI/CD quality checks",
  "AI-assisted QA workflows",
  "Smaller useful tools shipped faster",
];

/* --- Sponsorship: hardware fund, sponsorship tiers, funding providers, sponsor registry --- */

export type FundingCurrency = "EUR" | "USD";

export type VerifiedFundingSource = {
  provider: string;
  amount: number;
  currency: FundingCurrency;
  verifiedOn: string;
};

export type HardwareCampaignStatus = "unverified" | "active" | "paused" | "completed";

export type HardwareMilestone = {
  amount: number;
  title: string;
  description: string;
};

export type HardwareCampaign = {
  title: string;
  target: number;
  milestones: HardwareMilestone[];
  currency: FundingCurrency;
  status: HardwareCampaignStatus;
  verifiedAmount: number | null;
  lastVerifiedOn: string | null;
  verifiedSources: VerifiedFundingSource[];
  purpose: string[];
  preferredSpecs: string[];
};

/* No verified contributions recorded yet. Update verifiedAmount, lastVerifiedOn and
   verifiedSources only from a real, checked record; never estimate or round up. */
export const hardwareCampaign: HardwareCampaign = {
  title: "Professional Development Workstation Fund",
  target: 1500,
  /* Milestone 1 matches the Ko-fi campaign goal; the last milestone equals target. */
  milestones: [
    {
      amount: 550,
      title: "Minimum: budget laptop",
      description: "The minimum budget for a working development laptop. This is the goal of the Ko-fi campaign.",
    },
    {
      amount: 1500,
      title: "Optimal: full configuration",
      description: "A workstation matching the preferred specifications below, for parallel test runs and local AI work.",
    },
  ],
  currency: "EUR",
  status: "unverified",
  verifiedAmount: null,
  lastVerifiedOn: null,
  verifiedSources: [],
  purpose: [
    "Open-source software development",
    "QA and test automation",
    "Parallel automated test execution",
    "AI experimentation and local model evaluation",
    "MCP and AI agent development",
    "Technical research and educational content",
    "Independent professional work",
  ],
  preferredSpecs: [
    "32–64 GB RAM",
    "Modern multi-core processor",
    "Dedicated NVIDIA GPU preferred",
    "1 TB SSD or higher",
    "Linux compatibility",
  ],
};

/* Sums only verified sources in the campaign's own currency, so a USD pledge never
   gets silently blended into a EUR percentage. Each provider may appear at most once:
   a repeated provider name would double-count the same payout, so it throws instead
   of silently inflating the total. */
function sumVerifiedSources(campaign: HardwareCampaign): number {
  const seenProviders = new Set<string>();
  let total = 0;
  for (const source of campaign.verifiedSources) {
    if (source.currency !== campaign.currency) continue;
    if (seenProviders.has(source.provider)) {
      throw new Error(
        `${campaign.title}: duplicate verified funding source for provider "${source.provider}". Each provider must appear once in verifiedSources to avoid double-counting.`
      );
    }
    seenProviders.add(source.provider);
    total += source.amount;
  }
  return total;
}

/* verifiedAmount is the human-checked total; verifiedSources is its breakdown by
   provider. They must agree in the campaign's own currency, or the page would show a
   number nobody actually verified. Other-currency sources are returned separately so
   the page can show them without inventing an exchange rate. */
export function hardwareFundingProgress(campaign: HardwareCampaign = hardwareCampaign) {
  const otherCurrency = campaign.verifiedSources.filter((source) => source.currency !== campaign.currency);
  const matchingTotal = sumVerifiedSources(campaign);
  if (campaign.verifiedAmount === null) {
    return { state: "unverified" as const, percent: 0, otherCurrency };
  }
  if (matchingTotal !== campaign.verifiedAmount) {
    throw new Error(
      `${campaign.title}: verifiedAmount (${campaign.verifiedAmount} ${campaign.currency}) does not match the sum of verifiedSources (${matchingTotal} ${campaign.currency}). Keep both in sync before publishing.`
    );
  }
  const percent = Math.min(100, Math.round((campaign.verifiedAmount / campaign.target) * 100));
  return { state: "verified" as const, percent, otherCurrency };
}

export const sponsorCountGoal = { count: 10, label: "GitHub Sponsors" };

export type FundingProviderStatus = "active" | "planned";

export type FundingProvider = {
  name: string;
  status: FundingProviderStatus;
  url?: string;
};

export const fundingProviders: FundingProvider[] = [
  { name: "GitHub Sponsors", status: "active", url: "https://github.com/sponsors/JankoD84" },
  { name: "Ko-fi", status: "active", url: "https://ko-fi.com/janduris" },
  { name: "Donio", status: "planned" },
  { name: "Hardware sponsorship partners", status: "planned" },
];

const activeProvider = fundingProviders.find((provider) => provider.status === "active" && provider.url);
export const sponsorsUrl = activeProvider?.url ?? "https://github.com/sponsors/JankoD84";
export const koFiUrl =
  fundingProviders.find((provider) => provider.name === "Ko-fi" && provider.status === "active")?.url ?? null;

export const sponsorshipTiers = [
  {
    title: "Monthly Sponsorship",
    price: "from $5/month",
    focus: "Sustainable open-source development, project maintenance and infrastructure.",
  },
  {
    title: "One-time Sponsorship",
    price: "from $5",
    focus: "Hardware funding and independent development support.",
  },
];

export type SponsorCategory =
  | "Strategic Sponsors"
  | "Platinum Sponsors"
  | "Gold Sponsors"
  | "Silver Sponsors"
  | "Bronze Sponsors"
  | "Community Supporters"
  | "Hardware Fund Sponsors";

export const sponsorCategories: SponsorCategory[] = [
  "Strategic Sponsors",
  "Platinum Sponsors",
  "Gold Sponsors",
  "Silver Sponsors",
  "Bronze Sponsors",
  "Community Supporters",
  "Hardware Fund Sponsors",
];

export type Sponsor = {
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  category: SponsorCategory;
  recognitionStart: string;
  recognitionEnd: string | null;
  publicationConsent: boolean;
  active: boolean;
};

/* No sponsors recorded yet. Add an entry only once a sponsorship is real and the
   sponsor has given explicit publication consent; never invent a placeholder. */
export const sponsors: Sponsor[] = [];

export function visibleSponsors(list: Sponsor[] = sponsors, now: Date = new Date()): Sponsor[] {
  return list.filter((sponsor) => {
    if (!sponsor.publicationConsent || !sponsor.active) return false;
    if (new Date(sponsor.recognitionStart) > now) return false;
    if (sponsor.recognitionEnd && new Date(sponsor.recognitionEnd) < now) return false;
    return true;
  });
}

export type PortfolioRepo = { name: string; description: string; tags: string[]; url: string };

function repoFromOpenSource(name: string): PortfolioRepo {
  const repo = openSource.find((item) => item.name === name);
  if (!repo) throw new Error(`Unknown open-source repo for sponsors page: ${name}`);
  return { name: repo.name, description: repo.description, tags: repo.tags, url: `${profile.github}/${repo.name}` };
}

/* release-gate is not in the main openSource list yet; description and stack are copied
   verbatim from its own README and package.json ("Agent-native software release decisions
   with human control."), not invented for this page. */
const releaseGate: PortfolioRepo = {
  name: "release-gate",
  description: "Agent-native software release decisions with human control.",
  tags: ["Next.js", "TypeScript", "WebMCP"],
  url: `${profile.github}/release-gate`,
};

export const sponsorsPortfolioGroups: Array<{ title: string; repos: PortfolioRepo[] }> = [
  { title: "QA & Test Automation", repos: [repoFromOpenSource("api-tests-pytest-demo"), repoFromOpenSource("flaky-playwright-lab")] },
  { title: "Release Engineering & Intelligence", repos: [repoFromOpenSource("release-ready"), releaseGate] },
  { title: "DevSecOps & Developer Productivity", repos: [repoFromOpenSource("gates-doctor"), repoFromOpenSource("dependabot-tamer")] },
  { title: "SRE & Operations", repos: [repoFromOpenSource("oncall-rota"), repoFromOpenSource("expiry-radar")] },
];

export const hardwarePartnership = {
  intro:
    "Hardware manufacturers, retailers and technology partners can support this work directly, outside the individual sponsorship tiers above.",
  opportunities: [
    "Hardware sponsorship",
    "Refurbished development equipment",
    "Long-term equipment loans",
    "Independent technical reviews",
    "Development benchmarks",
    "Public partner recognition",
  ],
  disclaimer:
    "A partnership does not guarantee a positive review, editorial influence or commercial endorsement. Technical findings are reported as observed.",
};
