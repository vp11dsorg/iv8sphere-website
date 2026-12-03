// Careers — the six open roles. Official titles only, no codes or numbers;
// responsibilities rewritten here in plain job language.
// Titles are the common, high-demand modern titles.
export type Role = {
  slug: string;
  title: string; // official title — the heading
  modernTitle: string; // ONE modern title — the best, highest-demand one

  category: 'security' | 'systems' | 'data' | 'software' | 'web';
  categoryLabel: string;
  overview: string;
  stack: string[];
  mustHave: string[];
  niceToHave: string[];
};

export const ROLES: Role[] = [
  {
    slug: 'cybersecurity-engineer',
    title: 'Cybersecurity specialists',
    modernTitle: 'Cybersecurity Engineer',
    category: 'security',
    categoryLabel: 'Security',
    overview:
      'Protect our cloud, network and identity infrastructure. You build the threat detection that catches problems early, harden the systems people rely on, and lead containment when something goes wrong.',
    stack: ['AWS / Azure IAM', 'SIEM', 'EDR', 'Linux / Windows', 'Firewall & VPN', 'Zero-trust'],
    mustHave: [
      'Monitor security telemetry, logs and alerts; investigate anomalies and run incident response playbooks.',
      'Design and maintain access controls, encryption, firewalls, VPNs and cloud security guardrails.',
      'Audit infrastructure configurations, run vulnerability assessments and penetration tests, and close the exposure paths you find.',
      'Write and maintain incident runbooks, security policies, disaster recovery procedures and compliance test records.',
      'Work with engineering and product teams to fix security findings and support external risk audits.',
    ],
    niceToHave: ['Container security', 'NIST / ISO / CIS baselines', 'Detection automation and scripting'],
  },
  {
    slug: 'business-systems-analyst',
    title: 'Business systems specialists',
    modernTitle: 'Business Systems Analyst',
    category: 'systems',
    categoryLabel: 'Systems',
    overview:
      'Bridge business operations and engineering. You turn what the business needs into clear technical specifications, system integrations and test suites that engineering can actually build.',
    stack: ['REST / GraphQL APIs', 'SaaS / ERP / CRM', 'SQL', 'BI analytics', 'Jira'],
    mustHave: [
      'Work with stakeholders, engineering and operations to scope system enhancements and turn business strategy into technical deliverables.',
      'Review existing workflows and system architecture, and recommend efficiency upgrades, service standards and security controls.',
      'Write functional specifications, data flows and acceptance criteria for new features and third-party integrations.',
      'Run system, integration and user acceptance tests to verify reliability and accuracy before production releases.',
      'Advise leadership and teams on systems governance, rollout readiness and post-launch improvements.',
    ],
    niceToHave: ['Workflow automation', 'Data flow modelling', 'Systems governance experience'],
  },
  {
    slug: 'database-administrator',
    title: 'Database analysts and data administrators',
    modernTitle: 'Database Administrator',
    category: 'data',
    categoryLabel: 'Data',
    overview:
      'Design, tune and govern the databases our products run on. You keep transactional and analytical data fast, correct and properly governed — and you enforce the standards that keep it that way.',
    stack: ['PostgreSQL / MySQL / SQL Server', 'Snowflake / BigQuery', 'SQL', 'ETL / ELT pipelines', 'Data modelling'],
    mustHave: [
      'Gather data requirements across product and engineering teams and design logical and physical database architectures.',
      'Build, modify, integrate and validate schemas, data models and database environments.',
      'Write and optimise stored procedures, triggers, views and complex queries, and monitor workload performance.',
      'Evaluate storage engines and database tooling, and guide teams on indexing, partitioning and access patterns.',
      'Set and enforce data governance policies, data dictionaries, naming conventions and access permissions.',
    ],
    niceToHave: ['Indexing and partitioning at scale', 'Data catalog tools', 'Data modelling and governance tooling'],
  },
  {
    slug: 'systems-developer',
    title: 'Computer systems developers and programmers',
    modernTitle: 'Systems Developer',
    category: 'software',
    categoryLabel: 'Software',
    overview:
      'Build the foundational system, runtime and platform software that high-reliability workloads run on. You write code close to the machine and debug the problems nobody else can find.',
    stack: ['C / C++ / Rust / Go / Python', 'Linux / UNIX internals', 'Git', 'CI/CD', 'Profiling & diagnostics'],
    mustHave: [
      'Write, modify, integrate and test system-level and utility code against technical specifications.',
      'Maintain and refactor existing core programs to fix defects, improve stability and support evolving platform needs.',
      'Diagnose complex runtime, memory or OS-level bottlenecks and document root causes and trade-offs.',
      'Produce technical manuals, operational runbooks and status reports for ongoing software maintenance.',
      'Review third-party libraries, contribute to technical discovery and take part in code reviews.',
    ],
    niceToHave: ['System profiling tools', 'Low-level tooling experience', 'Kernel or runtime internals'],
  },
  {
    slug: 'software-developer',
    title: 'Software developers and programmers',
    modernTitle: 'Software Developer',
    category: 'software',
    categoryLabel: 'Software',
    overview:
      'Design, build and ship end-to-end software features across web, mobile and commerce products — clean architecture, automated tests, and code the next developer can read.',
    stack: ['TypeScript / JavaScript', 'Python / Java / C# / Go', 'REST / GraphQL APIs', 'Automated tests', 'Git'],
    mustHave: [
      'Write, modify, integrate and test application code for web, mobile, commerce or interactive software products.',
      'Turn product requirements and technical specs into modular, maintainable services and user-facing features.',
      'Debug production issues, trace cross-service dependencies and optimise runtime performance.',
      'Evaluate new frameworks, SDKs and developer tools to improve engineering velocity and product reliability.',
      'Write clear technical documentation, architecture notes and release documentation.',
    ],
    niceToHave: ['Cloud and mobile frameworks', 'Unit and integration test suites', 'Distributed services experience'],
  },
  {
    slug: 'web-developer',
    title: 'Web developers and programmers',
    modernTitle: 'Web Developer',
    category: 'web',
    categoryLabel: 'Web',
    overview:
      'Build fast, accessible and secure web applications that work with modern backend APIs. You own the web experience end to end — from the first paint to the deployment pipeline.',
    stack: ['HTML5 / CSS3', 'JavaScript / TypeScript', 'React / Next.js / Vue', 'REST / GraphQL APIs', 'Web performance'],
    mustHave: [
      'Develop, write, modify, integrate and test web application code, responsive interfaces and API integrations.',
      'Run quality, performance, accessibility and security audits, and use telemetry to refine the user experience.',
      'Define and run workflows for continuous site deployments, content updates and ongoing maintenance.',
      'Monitor live web properties to maintain uptime, Core Web Vitals and core functionality.',
      'Work with designers, backend engineers and product owners on web architecture and interactive media.',
    ],
    niceToHave: ['Browser security', 'Interactive media', 'Accessibility (WCAG 2.2 AA)'],
  },
];

// Form endpoints — SAMPLE values. Swap these two constants for the real ones
// (see the setup instructions in the final report / README). Nothing else
// in the site needs to change when you swap them.
export const CAREERS_FORM_ENDPOINT = 'https://formspree.io/f/SAMPLE_FORM_ID';
export const CAREERS_FORM_EMAIL = 'careers@iv8sphere.example'; // SAMPLE — intended recipient in Formspree
export const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/SAMPLE_FORM_ID';
export const CONTACT_FORM_EMAIL = 'contact@iv8sphere.example'; // SAMPLE — intended recipient in Formspree
// Cloudflare Turnstile test sitekey — always passes. Replace with your real
// sitekey from dash.cloudflare.com before going live.
export const TURNSTILE_SITEKEY = '1x00000000000000000000AA';
