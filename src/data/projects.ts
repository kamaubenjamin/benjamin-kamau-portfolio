export type ProjectStatus =
  | "Active development"
  | "Late-stage validation"
  | "Public demo verified"
  | "Hosted sandbox verified"
  | "Early prototype"
  | "Functional platform foundation"
  | "Maintenance milestone completed"
  | "Completed foundation"
  | "Completed learning project"
  | "Incomplete learning exercise"
  | "Existing platform foundation"
  | "Client Validation Prototype"
  | "Pilot-oriented release candidate"
  | "Production Deployed"
  | "Live Pilot"
  | "Demo Available"
  | "Paused - separate product";

export type ProjectStatusVariant = "default" | "emerald" | "lime";

export interface ProjectLink {
  url: string;
  label: string;
  kind: "preview" | "api" | "website" | "repository";
  primary?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  statusVariant: ProjectStatusVariant;
  shortDescription: string;
  cardDescription?: string;
  featuredDescription?: string;
  positioning?: string;
  valueProposition?: string;
  overview: string;
  problem?: string;
  responsibilities?: string;
  architecture?: string;
  architectureDetails?: string[];
  solution?: string;
  solutionDetails?: string[];
  caseStudySections?: Array<{
    title: string;
    description?: string;
    details?: string[];
  }>;
  capabilities?: string[];
  publicCapabilities?: string[];
  technologies: string[];
  cardTechnologies?: string[];
  challenges?: string;
  currentStatusHeading?: string;
  currentStatus?: string;
  currentStatusDetails?: string[];
  roadmap?: string;
  roadmapDetails?: string[];
  lessonsLearned?: string;
  paymentWorkflow?: string;
  paymentWorkflowDetails?: string[];
  engineeringHighlights?: string[];
  verifiedOutcomes?: string[];
  role?: string;
  roleDetails?: string[];
  servicePositioning?: string;
  callToAction?: string;
  ctaLabels?: string[];
  tags?: string[];
  screenshotRecommendations?: string[];
  demoVideoRecommendation?: string;
  liveDemoStatus?: string;
  repositoryStatus?: string;
  claimsNotToMake?: string[];
  image?: string;
  featured: boolean;
  links?: ProjectLink[];
}

const projectDisplayOrder = new Map([
  ["gymbolt-gym-management-system", 0],
  ["benkai-collect", 1],
  ["benkai-hospitality", 2],
  ["house-of-original", 3],
  ["exploreafrica-travel-platform", 4],
  ["intelligent-document-processing-platform", 5],
  ["spice-harvest-ops", 6],
  ["quoteflows", 7],
  ["essiedo-catalogue-pilot", 8],
  ["home-health-operations-demo", 9],
  ["slim-t-artist-website", 10],
  ["flow-sync", 11],
]);

const allProjects: Project[] = ([
  {
    slug: "benkai-hospitality",
    title: "BenKai Hospitality",
    category: "Restaurant & Small-Hotel Operations Software",
    status: "Late-stage validation",
    statusVariant: "lime",
    shortDescription:
      "Mobile-first hospitality operations platform bringing restaurant sales, checkout, stock, expenses and reporting into one workspace.",
    cardDescription:
      "Installable, multi-tenant restaurant and small-hotel operations software with staged checkout, inventory and staff-access workflows. Hosted staging acceptance has passed; production launch remains pending.",
    featuredDescription:
      "A mobile-first platform connecting restaurant sales, manual Till reconciliation, inventory, staff controls and reports. Hosted staging workflows have been validated; pilot evaluation is next.",
    positioning:
      "Staging-validated, pre-pilot hospitality software; not generally available.",
    overview:
      "BenKai Hospitality is an installable, mobile-first business operations platform designed for independent restaurants and small hotels. It helps business owners track daily sales, manage orders and payments, record stock movements and expenses, and review reports. Each business has its own workspace, configurable branding and access controls.",
    problem:
      "Small hospitality operators often record sales, M-Pesa confirmations, supplier purchases, stock counts and expenses separately. This makes it difficult to reconcile a busy day, track credit and understand ingredient usage without repeatedly checking paper ledgers and messages.",
    solution:
      "Bring the daily workflow into one phone-friendly workspace: create orders, record cash and manually verified Buy Goods Till payments, track credit and adjustments, manage menu prices and stock purchases, complete closing counts, and review operational reports. Staff permissions separate frontline tasks from sensitive financial and administrative functions.",
    publicCapabilities: [
      "Order entry, sales ledger and checkout workflows",
      "Cash, manually verified Till payments and credit tracking",
      "Menu and pricing management with owner-controlled access",
      "Stock purchases, ingredient usage and closing counts",
      "Expenses and operational reporting",
      "Role-based staff access and tenant-isolated business records",
      "Authorized administrators can suspend and restore workspace access without deleting records",
    ],
    capabilities: [
      "Mobile-first installable progressive web app",
      "Configurable business branding for separate restaurant and hotel tenants",
      "Orders and point-of-sale flow",
      "Cash, split/partial payments, manually verified Till receipts and credit",
      "Credit approvals, repayments and recorded refunds or reversals",
      "Menu pricing, archiving and restoring items",
      "Stock purchasing, closing counts and ingredient-use reconciliation",
      "Expenses and wage records",
      "Sales and operational reports, with gated Growth meal-costing and CSV workflows",
      "Role-scoped permissions and tenant-isolation checks in hosted staging",
    ],
    architecture:
      "React and TypeScript power the mobile-first application. Cloudflare Workers serves the app and routes API requests to a backend that stores operational records in Neon PostgreSQL. Business-level data boundaries and staff roles control access to records and workflows.",
    architectureDetails: [
      "Cloudflare Workers hosting and API routing, with Neon PostgreSQL for operational records",
      "Multi-tenant data boundaries with role-based access restrictions",
      "Installable responsive PWA with configurable tenant identity",
      "Staging validation for representative checkout, stock, credit and report flows",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Progressive Web App",
      "Cloudflare Workers",
      "Neon PostgreSQL",
      "Role-Based Access",
    ],
    cardTechnologies: [
      "React",
      "TypeScript",
      "PWA",
      "Cloudflare Workers",
      "Neon PostgreSQL",
    ],
    currentStatusHeading: "Hosted staging validated; pre-pilot release",
    currentStatus:
      "As of 24 November 2026, hosted staging checks passed for representative checkout, staff-role access, tenant isolation, credit handling, stock closing counts, Growth meal-costing, CSV restrictions, and workspace suspension and reactivation. These were controlled staging checks, not evidence of customer use. Physical iPhone acceptance, pilot evaluation and production sign-off remain outstanding.",
    roadmap:
      "Complete physical-device acceptance and pilot evaluation, review remaining administration and security lifecycle changes, then make a separate decision on production readiness and controlled onboarding. Automated Safaricom Till/M-Pesa verification and broad commercial availability are not claimed.",
    role:
      "BenKai Systems is responsible for product discovery, workflow design, mobile-first implementation, multi-tenant architecture, staging deployment and validation.",
    callToAction:
      "Run a restaurant or small hotel and want clearer control of orders, stock and daily sales? Talk to BenKai Systems about your current workflow. Public self-service onboarding is not open yet.",
    repositoryStatus: "Private proprietary source repository",
    liveDemoStatus: "No unrestricted public demo is advertised.",
    claimsNotToMake: [
      "No production launch or general customer onboarding claim",
      "No paying-customer, adoption, revenue, savings or operational impact metrics",
      "No automatic or bank-verified M-Pesa/Till integration claim",
      "No physical iPhone/device acceptance claim",
      "No completed pilot evaluation or disaster-recovery certification claim",
      "No claim that all pending administrative lifecycle changes are deployed",
      "Do not publish private staging credentials, invitation links, infrastructure identifiers or tenant data",
    ],
    featured: true,
  },
  {
    slug: "intelligent-document-processing-platform",
    title: "Intelligent Document Processing Platform",
    category: "Document Intelligence & Workflow Automation",
    status: "Active development",
    statusVariant: "lime",
    shortDescription:
      "Processes business documents through structured extraction, validation and automated workflows, with a tested purchase-order foundation.",
    publicCapabilities: [
      "PDF, spreadsheet, CSV and email document ingestion",
      "Structured parsing and field validation",
      "Purchase-order totals and line-item checks",
      "Configurable document-processing workflows",
      "Tenant-scoped technical preview",
    ],
    overview:
      "A document-processing system for turning varied files into structured, validated information. It combines document intake, field and table parsing, workflow steps and a read-only technical preview.",
    problem:
      "Invoices, purchase orders and other business documents arrive in different layouts, making accurate data entry and validation difficult.",
    solution:
      "Documents are parsed and checked through repeatable workflows so teams can identify inconsistent fields, totals and records before using the results.",
    solutionDetails: [
      "Ingestion supports PDF, CSV, XLSX, email and TXT inputs, canonical document normalization and a document-classification skeleton.",
      "Structural processing includes document models, block parsing, section parsing, table parsing, structural validation and document quality scoring.",
      "Workflow foundations include contracts, definitions, a workflow DSL, workflow validation, DAG construction, execution and a reusable workflow workspace.",
      "Implemented operations include ingest, transform, filter, fuzzy-match, compare, alert and report, supported by telemetry and audit-oriented execution foundations and example business workflow definitions.",
    ],
    architecture:
      "The processing backend and the newer Document Intelligence FlowSync implementation form a separate frontend and API experience. The original Competitor Price Intelligence FlowSync implementation remains a separate product: shared design patterns are acceptable, but business logic, APIs, entities, workflows and integrations remain separate, and the two interfaces are not one unified production product.",
    architectureDetails: [
      "The read-only Document Intelligence API provides tenant-scoped document queries plus document-detail, validation, matching, processing-history and purchase-order endpoints.",
      "The canonical purchase-order model uses a deterministic extraction contract and exact monetary validation with Decimal, including arithmetic reconciliation for line totals, subtotal, tax and grand total.",
      "Corpus v1 measures exact classification, header, party, date, line-item, financial-reconciliation and warning/finding outcomes across six fictional deterministic layouts.",
      "Bounded supplier and ship-to recovery supports serialized standalone labels and machine-readable PDF visual headers without introducing OCR or probabilistic extraction.",
      "Supabase authentication is paired with authenticated backend session validation, active-membership resolution, role and membership-status validation, tenant UUID-based authorization and tenant-scoped API requests.",
      "The tenant UUID remains the authorization authority. The authoritative tenant slug only selects the controlled fictional UAT fixture namespace; it does not replace authorization or grant access. Mapping is restricted between the UAT tenant and that fixture namespace.",
      "Tenant isolation conceals unauthorized records with safe 404 behavior, while session projection avoids exposing sensitive authentication details.",
      "Automated backend, API, provider and tenant-isolation tests cover the platform foundations, with synthetic purchase-order fixture support for the governed UAT path.",
      "UAT API (technical preview, authenticated and read-only, synthetic data): https://flowsync-document-intelligence-api.vercel.app",
    ],
    capabilities: [
      "PDF, CSV, XLSX, email and TXT ingestion",
      "Structural block, section and table parsing",
      "Workflow DSL and DAG execution",
      "Tenant-scoped FastAPI document APIs",
      "Supabase authentication and tenant isolation",
      "Canonical purchase-order modelling",
      "Decimal-based financial validation",
      "Six-layout fictional purchase-order accuracy corpus",
      "Exact field, line-item, financial and finding metrics",
      "Deterministic repeatability and state isolation",
      "Read-only React and TypeScript FlowSync UAT interface",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Pandas",
      "PostgreSQL",
      "Supabase",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Pytest",
      "RapidFuzz",
      "Vercel",
    ],
    cardTechnologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Supabase",
      "Document Parsing",
    ],
    currentStatusHeading:
      "Current milestone: v0.23 — Purchase-Order Accuracy Corpus Foundation",
    currentStatus:
      "The v0.23 foundation is implemented and locally verified. Six fictional layouts exercise deterministic classification, canonical extraction, strict comparison and expected-valid or expected-invalid outcomes. The hosted v0.22 demonstration remains a synthetic, authenticated, read-only UAT technical preview; IDP is in active development and is not production-ready.",
    currentStatusDetails: [
      "Six unique fictional layouts cover conventional, vertical, wrapped-description, reordered-column, missing-optional-field and malformed-validation cases.",
      "Exact classification, header, party, date, line-item count/field, financial-reconciliation, warning/finding and overall metrics are reported.",
      "Deterministic repeatability and cross-fixture state isolation are verified.",
      "22 focused purchase-order and corpus tests pass.",
    ],
    roadmap:
      "Future expansion remains governed and claim-bounded. OCR, human review/correction and controlled AI-assisted extraction require separate architecture, privacy, security and evaluation gates.",
    roadmapDetails: [
      "Additional governed fictional layouts and supported-pattern coverage",
      "Persistent document lifecycle",
      "Private upload and object storage",
      "Human review and correction",
      "OCR fallback",
      "Controlled AI-assisted extraction",
      "Production hardening",
    ],
    links: [
      {
        url: "https://flowsync-document-intelligence-uat.vercel.app",
        label: "View Technical Preview",
        kind: "preview",
        primary: true,
      },
      {
        url: "https://flowsync-document-intelligence-api.vercel.app/docs",
        label: "UAT API",
        kind: "api",
      },
    ],
    featured: true,
  },
  {
    slug: "home-health-operations-demo",
    title: "Home Health Operations Demo",
    category: "Responsive Home-Health Operations Prototype",
    status: "Client Validation Prototype",
    statusVariant: "lime",
    shortDescription:
      "Interactive home-health prototype for patient records, caregiver notes, vital signs, tasks, alerts and invoices, using fictional sample data.",
    publicCapabilities: [
      "Patient and caregiver workflow prototype",
      "Vital-sign entries and care notes",
      "Care tasks, follow-ups and alerts",
      "Invoice status and draft creation",
      "Responsive fictional-data demonstration",
    ],
    cardDescription:
      "Responsive home-health operations prototype built from real client discovery, combining patient records, caregiver updates, vital signs, care tasks, operational alerts and invoicing in one workflow.",
    positioning:
      "Turning real operational requirements into a working client-validation system.",
    valueProposition:
      "I gathered real operational requirements and translated them into a working interactive prototype so the workflow could be validated before investing in backend, authentication and production security infrastructure.",
    overview:
      "An interactive home-health operations prototype demonstrating patient records, caregiver notes, vital signs, tasks, alerts and invoicing. It uses fictional sample data and does not store real patient records.",
    problem:
      "A small home-health operation needs a clear way to coordinate caregivers, patient observations, follow-ups and invoicing without navigating a complex hospital system.",
    solution:
      "The responsive prototype brings those activities into one interface so the proposed workflow can be evaluated before building a production system.",
    solutionDetails: [
      "Dashboard views for active patients, caregiver count, today’s tasks, active alerts, outstanding invoices and recent activity",
      "Patient records with assigned caregivers, care status, latest activity and detailed vital-sign, note, task and activity views",
      "Caregiver workflows for assigned patients, today’s tasks, vital-sign entry, patient notes, task completion and task reopening",
      "Operational task alerts, review flags, follow-up reminders and invoice-related alerts",
      "KES invoice list, service periods, amounts, Draft/Sent/Paid/Overdue states and draft invoice creation",
      "Interactive changes update local React application state without claiming server persistence",
    ],
    caseStudySections: [
      {
        title: "Business Discovery",
        description:
          "The prototype originated from requirements discovery with a prospective client operating primarily in home health. The goal was to make a small current workflow visible and testable without prematurely committing to hospital-scale software or production healthcare infrastructure.",
        details: [
          "Discovery baseline: two patients and three caregivers",
          "Requirements covered notes, vital signs, caregiver tasks, task status, alerts, invoicing and accessible UX",
          "The prospective client is not presented as a paying production client or as an organization currently running the prototype in production",
        ],
      },
      {
        title: "Key Workflows",
        details: [
          "Dashboard: active patients, caregivers, today’s tasks, alerts, outstanding invoices and recent activity",
          "Patients: fictional records, assigned caregivers, care status and latest activity",
          "Patient detail: blood pressure, pulse, temperature, SpO2, timestamped notes, care tasks and activity history",
          "Caregiver workflow: assigned patients, task review, vital-sign recording, note entry, completion and reopening",
          "Alerts and invoicing: operational follow-ups plus KES invoice creation and status tracking",
        ],
      },
      {
        title: "Patient & Caregiver Experience",
        description:
          "The interface connects patient context with caregiver action. Users can inspect a fictional patient’s summary and assigned caregiver, review vital-sign history and timestamped notes, and work through completed or pending care tasks in the same prototype flow.",
      },
      {
        title: "Alerts & Invoicing",
        description:
          "Operational alerts cover task issues, review flags, follow-up reminders and invoice-related attention. The invoice workflow presents service period, KES amount and Draft, Sent, Paid or Overdue state, and supports creating a draft invoice in local state.",
      },
      {
        title: "Responsive Engineering",
        description:
          "Responsive behavior was deliberately validated across mobile, tablet, laptop and large-desktop widths rather than treated as a desktop-only dashboard adaptation.",
        details: [
          "Mobile validation at 360px, 390px and 430px",
          "Tablet validation at 768px and 1024px",
          "Laptop validation at 1280px and 1440px",
          "Large-desktop validation at 1600px and 1920px",
          "Mobile bottom navigation and desktop sidebar navigation",
          "Touch-friendly controls, responsive records/forms/dialogs, safe mobile viewport behavior, no page-level horizontal overflow and bounded large-screen content width",
        ],
      },
      {
        title: "Validation",
        description:
          "The current prototype passed implementation and hosted-preview checks. These are prototype engineering checks, not evidence of production healthcare readiness.",
        details: [
          "TypeScript typecheck and production build passed",
          "Cloudflare-hosted root, JavaScript/CSS assets and favicon returned HTTP 200",
          "Root refresh, major navigation and patient-detail workflow passed",
          "Hosted checks passed at 390px mobile and 1440px desktop",
          "No browser runtime errors or page-level horizontal overflow were observed during the recorded validation",
        ],
      },
      {
        title: "Current Prototype Boundaries",
        description:
          "This is a frontend-only client-validation prototype using fictional sample patient data and local React application state. It is designed to validate workflow before backend, authentication, persistence and production security work.",
        details: [
          "No real patient information is processed",
          "No production backend, database, authentication, server persistence, Neon or Supabase implementation",
          "Not production healthcare software and not operationally deployed at a healthcare business",
          "No diagnosis, treatment recommendation or autonomous clinical AI capability",
          "No HIPAA, GDPR healthcare, medical certification, regulatory approval or other compliance claim",
        ],
      },
    ],
    architecture:
      "The implemented architecture is a React and TypeScript single-page frontend built with Vite and responsive CSS, hosted on Cloudflare Pages. Interactive workflow changes are held only in local React application state; there is no production backend, database, authentication layer or server persistence.",
    architectureDetails: [
      "Fictional sample data supports safe workflow demonstration without real healthcare records",
      "Local state powers patient, caregiver, task, alert and invoice interactions for validation",
      "The private source repository is not exposed as a public portfolio CTA",
    ],
    capabilities: [
      "Patient and caregiver workflow modelling",
      "Vital-sign history and entry",
      "Timestamped caregiver notes",
      "Care-task completion and reopening",
      "Operational alerts and follow-up flags",
      "KES invoice creation and status tracking",
      "Responsive mobile and desktop navigation",
      "Interactive local-state workflow validation",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Responsive CSS",
      "Local React State",
      "Git",
      "GitHub",
      "Cloudflare Pages",
    ],
    cardTechnologies: ["React", "TypeScript", "Vite", "Responsive UI", "Workflow Design"],
    role:
      "Benjamin led the work from business discovery and workflow modelling through product scoping, frontend implementation, deployment, responsive validation and claim-bounded project governance.",
    roleDetails: [
      "Business discovery, requirements analysis, workflow modelling and scope control",
      "Application architecture and React/TypeScript implementation",
      "Patient, caregiver task, operational alert and invoice workflow design",
      "Interactive local-state implementation and responsive UX engineering",
      "Cloudflare Pages deployment, responsive validation and project documentation",
    ],
    currentStatusHeading: "Current Status & Prototype Boundaries",
    currentStatus:
      "Client Validation Prototype. The responsive interactive frontend is deployed for workflow review using fictional sample data and local application state. It is not a production healthcare system and is not operating at the prospective client’s business.",
    currentStatusDetails: [
      "Working hosted prototype for iterative client validation",
      "Frontend-only implementation with no server persistence",
      "No real patient information, production backend, database or authentication",
      "No paying-client, production-use, healthcare-compliance or clinical capability claim",
    ],
    roadmap:
      "Any progression beyond client validation requires separately designed and verified production infrastructure, security, operational and compliance work.",
    roadmapDetails: [
      "Production backend and database",
      "Authentication and role-based access",
      "Secure persistence and production patient-data security",
      "Audit logging, backup/recovery and production monitoring",
      "Regulatory/compliance review and production deployment controls",
    ],
    callToAction:
      "Need to turn an operational process into a testable workflow before committing to production infrastructure? Let’s map and validate the work first.",
    liveDemoStatus: "https://richard-home-health-demo.pages.dev",
    repositoryStatus: "Private Repository",
    claimsNotToMake: [
      "No claim of a paying production client or operational healthcare deployment",
      "No claim that real patient information is processed or persisted",
      "No production backend, database, authentication, Neon or Supabase claim",
      "No production healthcare readiness, diagnosis, treatment recommendation or autonomous clinical AI claim",
      "No HIPAA, GDPR healthcare, medical certification, regulatory approval or compliance-certification claim",
    ],
    links: [
      {
        url: "https://richard-home-health-demo.pages.dev",
        label: "View Live Demo",
        kind: "preview",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "flow-sync",
    title: "FlowSync — Competitor & Workflow Intelligence",
    category: "Competitor Intelligence Control Plane",
    status: "Existing platform foundation",
    statusVariant: "emerald",
    shortDescription:
      "Technical preview for competitor monitoring and workflow dashboards, with records, alerts and integration foundations still under validation.",
    publicCapabilities: [
      "Competitor records and CSV imports",
      "Monitoring and dashboard views",
      "Authentication interface foundations",
      "External workflow and telemetry API clients",
      "Full live Engine integration remains unverified",
    ],
    overview:
      "FlowSync is a Next.js operator and control-plane frontend for Competitor Price Intelligence, with Clerk authentication UI, Supabase-backed competitor records, dashboard views and an API-first boundary to a separately hosted execution and data plane. Its source repository is private and proprietary.",
    problem:
      "Workflow products need reusable interface, authentication, analytics and integration patterns without coupling otherwise separate product domains.",
    solution:
      "Built Next.js, React, TypeScript and Tailwind CSS foundations covering Clerk sign-in and sign-up UI, Supabase-backed competitor records and CSV imports, dashboard and monitoring views, and typed API clients for external workflow and telemetry services.",
    architecture:
      "FlowSync does not own scraping or execution; those responsibilities remain in the external Competitor Price Intelligence Engine. Live Engine integration is not fully verified. FlowSync is also separate from IDP’s internal apps/flowsync-document-intelligence frontend: the products do not share domain state, routes, backend contracts or security assumptions.",
    capabilities: [
      "Next.js, React, TypeScript and Tailwind CSS interface foundation",
      "Clerk authentication UI foundations",
      "Supabase-backed competitor records and realtime refresh",
      "CSV parsing and validation for competitor imports",
      "Dashboard, monitoring, alert and report views",
      "Typed API clients for external workflow controls and telemetry",
      "Polling safeguards and response normalization",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "Supabase",
      "Recharts",
      "Papa Parse",
    ],
    currentStatus:
      "The hosted FlowSync dashboard remains a public technical preview for Competitor Price Intelligence and workflow monitoring. Some live data fetching still needs correction, and end-to-end Engine integration is not fully verified, so it is not production-ready or fully data-integrated. Source is private and proprietary.",
    repositoryStatus: "Private Repository",
    links: [
      {
        url: "https://flow-sync-beta.vercel.app/dashboard",
        label: "View FlowSync Dashboard",
        kind: "preview",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "slim-t-artist-website",
    title: "Slim T — Artist & Music Website",
    category: "Artist Websites & Digital Platforms",
    status: "Production Deployed",
    statusVariant: "emerald",
    shortDescription:
      "Custom artist website for music, video, releases and booking enquiries, with protected content administration and a private merchandise preview.",
    cardDescription:
      "Production-deployed musician website with music and video integration, releases, booking enquiries and a protected artist administration workspace.",
    overview:
      "A custom public website for Slim T that brings music, videos, releases, artist information, social links and booking enquiries into a single branded digital presence. The artist administration workspace supports content updates without requiring changes to the public site code.",
    problem:
      "Artists need a central, branded destination for their work and booking enquiries rather than relying solely on scattered social profiles and streaming links.",
    solution:
      "BenKai Systems designed and built a responsive artist website with integrated YouTube playback, release presentation, booking enquiries, social links and protected content management. A separate merchandise feature has been developed for controlled private preview.",
    architecture:
      "The site uses Cloudflare Workers for hosting and application logic, D1 for structured content, R2 for media storage and Cloudflare Access to protect administration.",
    publicCapabilities: [
      "Responsive branded artist website",
      "Music, YouTube videos and release presentation",
      "Booking enquiry form and social links",
      "Protected artist content administration",
      "Private merchandise management and gallery preview",
    ],
    capabilities: [
      "Responsive branded artist website",
      "Music, YouTube videos and release presentation",
      "Booking enquiry form and social links",
      "Protected content administration",
      "Private merchandise product editing, variants, pricing and image galleries",
    ],
    technologies: ["TypeScript", "Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Cloudflare Access"],
    currentStatus:
      "The public artist website is production-deployed. The merchandise administration and gallery have been validated in private preview; the public merchandise storefront remains disabled pending separate activation. Final client handover is not claimed.",
    currentStatusDetails: [
      "Public website deployed; final client closure remains pending",
      "Merchandise storefront and its public API remain disabled",
      "No completed sale, booking, revenue, adoption or measured business impact is claimed",
    ],
    role: "BenKai Systems designed, implemented and deployed the website and its protected administration workflows.",
    callToAction: "Need a branded website for your music, creative work or business? Talk to BenKai Systems about your requirements.",
    claimsNotToMake: [
      "No publicly available merchandise storefront or live commerce claim",
      "No completed client handover, paid adoption, sales, booking or revenue claim",
      "Do not expose private administration links, credentials or storage configuration",
    ],
    repositoryStatus: "Source repository is not advertised.",
    links: [
      {
        url: "https://slimt.benkaisystems.co.ke/",
        label: "Visit Live Website",
        kind: "website",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "pair-and-place-website-operations",
    title: "Pair and Place Website Operations",
    category: "Web Operations & Support",
    status: "Maintenance milestone completed",
    statusVariant: "emerald",
    shortDescription:
      "Maintenance of a live WordPress website, covering recoverability, booking checks, email delivery and safer day-to-day site operations.",
    publicCapabilities: [
      "Website recovery backups",
      "Booking form and notification testing",
      "Email delivery verification",
      "Plugin and theme cleanup",
      "Kenya timezone correction",
    ],
    overview:
      "Pair and Place is a live travel and accommodation website that required careful maintenance without redesigning the public experience. Benjamin completed a structured technical review, created verified recovery backups, removed unnecessary plugins and themes, corrected local-time configuration, tested booking submissions and outbound email delivery, improved internal booking notifications and documented remaining usability, hosting and analytics work. The site remained live and operational throughout the engagement.",
    solution:
      "Established a website backup and maintenance baseline, corrected the timezone, tested the booking form and SMTP or email delivery, and reviewed booking-notification improvements, security and reliability.",
    capabilities: [
      "Two verified recovery backups",
      "Booking form and submission storage tested",
      "SMTP and inbox delivery verified",
      "Booking notification wording improved",
      "Unused plugins, themes and spam cleaned",
      "Timezone corrected for Kenyan operations",
      "Low-risk updates completed safely",
      "Remaining booking, hosting and analytics gaps documented",
    ],
    technologies: ["WordPress", "Elementor", "PHP", "MariaDB", "WP Mail SMTP", "ACF", "GTM4WP"],
    currentStatus:
      "The safe WordPress-side maintenance phase is complete. The engagement is paused pending hosting-panel access and client requests; the Elementor stack, hosting review, analytics, conversion tracking and booking-form improvements remain pending.",
    architecture:
      "The linked site is the live client website. Benjamin’s engagement covered maintenance, technical review, recoverability, booking-form testing, email delivery, reliability and operational cleanup; it does not represent a claim that he originally designed or built the complete website.",
    links: [
      {
        url: "https://pairandplace.com",
        label: "Visit Live Website",
        kind: "website",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "exploreafrica-travel-platform",
    title: "ExploreAfrica",
    category: "Travel Operations Platform",
    status: "Late-stage validation",
    statusVariant: "emerald",
    shortDescription:
      "Multi-tenant travel operations platform connecting enquiries, CRM, itineraries, bookings, travellers, payments, reservations and Trip Ready review.",
    publicCapabilities: [
      "Agency workspaces with tenant-isolated access",
      "Enquiries, leads, customers and CRM follow-up",
      "Packages, itineraries, bookings and travellers",
      "Payments, documents and supplier reservations",
      "Trip Ready reviews and profitability reporting",
      "Web platform undergoing final validation",
    ],
    positioning:
      "Production web release validated · Environments temporarily paused.",
    valueProposition:
      "From enquiry to Trip Ready — one operational flow for travel agencies, connecting customer intake, CRM, itinerary planning, bookings, travellers, payments, documents, supplier reservations and readiness decisions inside tenant-isolated workspaces.",
    overview:
      "ExploreAfrica brings travel enquiries, customer follow-up, itineraries, bookings, travellers, payments and trip preparation into one agency workspace. Its production web release previously passed deployment and health checks; the associated Supabase environment has since been intentionally paused.",
    problem:
      "Travel agencies can lose track of customer details, payments and trip preparations when records are spread across messages, spreadsheets and separate tools.",
    solution:
      "Connected agency workflows help staff manage an enquiry through booking, traveller records, documents and Trip Ready review, with separate access for each agency.",
    architecture:
      "The multi-tenant SaaS platform uses Supabase authentication, PostgreSQL Row Level Security and tenant-scoped data, roles and permissions to isolate agency workspaces. Tenant-owned Website and Hosted Form connections use connection keys and server-side tenant resolution to route each public enquiry into the correct CRM workspace, without broadcasting it across tenants. Platform Admin, tenant staff and customer workflows remain separated by role and tenant boundaries.",
    capabilities: [
      "Multi-tenant SaaS: isolated agency/workspace tenants, tenant-scoped data and RLS-enforced isolation",
      "Platform Admin and tenant roles, team invitations and role-based access",
      "Customer intake: public website enquiry capture, Hosted Forms and tenant-scoped website connections",
      "Source/provenance tracking for website, referral and returning-customer enquiries; WhatsApp/Instagram sources are manually attributed/source-labelled, not live provider ingestion",
      "CRM: enquiry capture, lead qualification, follow-up, opportunities, customer conversion and source tracking",
      "Packages / itineraries: reusable package templates, itinerary building and customer-facing travel context linked to operational workflows",
      "Bookings: tenant-scoped records, customer relationships, traveller allocation, amount/balance visibility and operational status",
      "Travellers: records, booking association and traveller readiness information",
      "Payments: payment records, booking reconciliation, paid/outstanding balances and Finance User workflow; currency-safe display with KES cases validated",
      "Documents: metadata and review workflow with Trip Ready document dependencies",
      "Suppliers / reservations: supplier records, reservation/preparation records, confirmed/pending states and follow-up handling",
      "Trip Ready: travellers, payments, documents and reservations/preparation combined into Ready / Needs Review operational decision support",
      "Reporting / profitability: operational reporting, currency-aware profitability controls and received/outstanding financial visibility where supported; not full accounting software",
      "Connections: tenant-owned Website / Hosted Form connections, server-side tenant resolution and validated cross-tenant routing/isolation without enquiry broadcast",
      "Secure customer trip portal",
    ],
    caseStudySections: [
      {
        title: "Industry-oriented workflow validation",
        description:
          "Industry-oriented workflow validation has been performed using realistic dummy/test data across enquiry, CRM, package, customer, booking, traveller, payment, reservation, document and Trip Ready scenarios.",
        details: [
          "Cross-tenant routing and isolation were validated using controlled test workspaces and dummy data.",
          "This validation does not establish paying customers, real customer adoption, live customer transactions or commercial success.",
        ],
      },
      {
        title: "Recent quality and hardening work",
        details: [
          "Admin UX: refined premium visual system, stronger action hierarchy, clearer empty states, improved dense operational tables, responsive/mobile improvements and accessibility improvements.",
          "Interaction safety: consistent View/Edit/Review loading states and duplicate-click protection.",
          "Routing: fixed cross-domain Admin detail-route 404s and restored booking, traveller, payment and document detail navigation.",
          "Currency: corrected Trip Ready KES display while retaining mixed/unknown-currency safety.",
          "Staff onboarding: fixed first-time invitations so invitees can receive an invite → establish a verified Auth session → set a password → activate membership → enter the assigned workspace. Password persistence occurs before membership activation, with tenant isolation preserved.",
          "Production: accepted staging improvements promoted to production; the production environment remained separate from validation/test data, with no staging secrets or keys exposed.",
        ],
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Supabase Storage",
      "RLS",
      "Tailwind CSS",
    ],
    currentStatusHeading:
      "Current Status",
    currentStatus:
      "The ExploreAfrica production web release was deployed and verified healthy before its Supabase-backed environments were intentionally paused to manage free-tier resource limits. Production Admin and staging Admin links remain listed, but authenticated workflows may not be usable until their databases are reactivated. Final acceptance and commercial launch are not claimed.",
    roadmap:
      "Remaining work focuses on evidence-backed validation feedback, performance and scale readiness, final regression and acceptance, and freezing the current web release. Flutter/mobile V1 follows after web sign-off.",
    repositoryStatus: "Private Repository",
    claimsNotToMake: [
      "No fake customer count, customer-adoption metrics or paying-agency claim from internal validation",
      "No fake revenue/result claim, commercial-success claim or invented testimonial",
      "No universally production-proven-at-scale claim",
      "No claim that every possible production workflow has been exercised at scale",
      "No live WhatsApp/Instagram ingestion claim unless provider integration is verified",
      "No live M-Pesa/Safaricom transaction claim unless independently verified",
      "No Flutter/mobile implementation claim; mobile V1 follows web sign-off",
      "No full accounting-software claim",
    ],
    links: [
      {
        url: "https://exploreafrica-public.vercel.app",
        label: "Public Website",
        kind: "website",
        primary: true,
      },
      {
        url: "https://exploreafrica-admin-staging.vercel.app",
        label: "Admin Staging (Paused)",
        kind: "website",
      },
      {
        url: "https://exploreafrica-admin.vercel.app",
        label: "Admin Production (Paused)",
        kind: "website",
      },
    ],
    featured: false,
  },
  {
    slug: "gymbolt-gym-management-system",
    title: "GymBolt Management System",
    category: "Gym Operations & Member Management Platform",
    status: "Pilot-oriented release candidate",
    statusVariant: "lime",
    shortDescription:
      "Gym operations platform for membership, payments, attendance, sessions and lockers, with a separately hosted public demo and a previously deployed controlled pilot.",
    publicCapabilities: [
      "Member records and billing history",
      "Attendance and session tracking",
      "Locker assignment and release",
      "Cashbook and operational records",
      "Staff permissions and member self-service",
    ],
    cardDescription:
      "Gym operations platform shaped by receptionist feedback, with a hosted public demo and a previously deployed controlled pilot. Pilot reactivation is not yet verified.",
    featuredDescription:
      "Membership, billing, attendance and locker workflows in a hosted public demo, with prior controlled-pilot deployment experience.",
    positioning:
      "Hosted public demo · Previously deployed controlled pilot · Reactivation unverified.",
    valueProposition:
      "Role-based Admin, Staff and Member experiences backed by Supabase Auth, PostgreSQL/RLS and a responsive SaaS interface for real gym workflow validation.",
    overview:
      "GymBolt is a configurable gym operations platform shaped through live receptionist feedback, with governed membership, billing, attendance, session, locker, service, cashbook, member-portal and mobile-continuity workflows. Benjamin iterated the system around receptionist pain points and hardened registration, billing, attendance, service access, mobile continuity and historical data so operational mistakes do not corrupt the workflow.",
    problem:
      "Gym operators need membership, attendance, billing, sessions, lockers and operational finance records to remain consistent while protecting member privacy. Disconnected tools and manual workflows can create unclear entitlement state, billing inconsistencies, weak attendance controls and fragmented member service.",
    solution:
      "GymBolt centralizes Admin, Staff and Member workflows while keeping billing/payment as the source of truth for membership and service access. Strict RLS/privacy boundaries, controlled hosted migrations, backups, integrity checks and isolated QA data supported safe iteration during the previously validated pilot.",
    solutionDetails: [
      "Admin / Staff / Member role separation with role-aware navigation and access",
      "Governed invoice to exact payment to membership transition lifecycle",
      "PostgreSQL RLS/privacy boundaries with member-only access to own records",
    ],
    caseStudySections: [
      {
        title: "Key Capabilities",
        details: [
          "Admin / Staff / Member role separation with role-aware navigation and strict RLS/privacy boundaries",
          "Member registration with optional No Package / Not Started state, intentional Start Membership, Member Applications and Weekly, Monthly, 12 Sessions/month, Half Year and Yearly packages",
          "Time In / Time Out attendance, duplicate check-in protection, session consumption, remaining-session tracking and Nairobi/local-date behavior",
          "Billing, invoices, partial payments, receipts, lockers, standalone services, cashbook, expenses, trainer payments, daily/monthly income and net visibility",
          "Classes, trainers, inventory, announcements and responsive light/dark/system-theme SaaS UX",
        ],
      },
      {
        title: "Membership & Billing Lifecycle",
        description:
          "GymBolt uses a governed invoice to exact payment to subscription/membership transition lifecycle. Invoice creation alone never changes entitlement state; activation, renewal and future membership transitions happen only after authoritative settlement.",
        details: [
          "Partial or multiple payments are supported; access starts only when the invoice balance is exactly settled",
          "Duplicate membership requests are blocked server-side and an existing open request is reused through Continue Payment",
          "Cancelled historical memberships never appear as the current package, preserving history without corrupting current state",
        ],
      },
      {
        title: "Billing, Finance & Receipts",
        description:
          "Billing and finance workflows use authoritative records for invoices, payments, receipts and cashbook visibility. Production M-Pesa and receipt-email delivery are intentionally disabled.",
        details: [
          "Invoices, payments and receipts with member-visible history",
          "Cashbook workflows covering expenses, income and net tracking",
          "Standalone Day Session / 1 Day service shows the configured KSh 250 price while allowing a negotiated lower recorded amount without changing the catalogue price",
          "Steam Bath and Steam Towel are available as standalone services",
        ],
      },
      {
        title: "Member Portal",
        description:
          "Members securely access only their own records through a responsive desktop/mobile portal for self-service visibility.",
        details: [
          "Membership status, current plan, session balances and visit/attendance history",
          "Invoices, payments, receipts, profile, supported classes/bookings and announcements",
          "Member-specific privacy enforced through role boundaries and RLS",
        ],
      },
      {
        title: "Reception Workflows",
        details: [
          "Membership: Find/Open Member → No Package / Not Started → select package → Create Payment Request → Continue Payment when open → settle invoice → Attendance / Check In → optional locker → Check Out",
          "Day Session: Find/Open Member → Sell Day Session → confirm or adjust KSh 250 amount → record payment → one-use service available → Attendance / Check In",
        ],
      },
      {
        title: "Mobile Workflow Continuity",
        description:
          "Safe UI context persists for approximately two hours when reception switches to WhatsApp, calls or other apps; authoritative data refreshes after inactivity without redirecting to the Dashboard.",
        details: [
          "Current page, member search/opened member, Attendance date/search, Billing filter/search, Cashbook month and practical scroll position can be restored",
          "Sensitive payment forms and mutations are never auto-restored, replayed or presented as offline operation",
        ],
      },
      {
        title: "Admin / Staff Operations",
        details: [
          "Member management, Member Applications, membership plans, session packages and Start Membership",
          "Staff/admin controlled Time In and Time Out attendance with authoritative session entitlement rules",
          "Locker assignment, release and occupied/available workflow tied to attendance/check-in operations",
          "Classes, trainers, inventory and announcements for day-to-day operations",
        ],
      },
      {
        title: "Engineering Quality & Pilot-Safe Iteration",
        description:
          "The previously hosted pilot used migration discipline, live-data backup procedures, integrity checks and isolated QA data to support safe workflow validation.",
        details: [
          "A permanently isolated QA member and test-data path support regression testing in the hosted environment without mixing test activity with pilot member records",
          "Role/privacy boundaries are preserved for QA and pilot data",
          "31/31 hosted migrations applied through 20260902160000_reception_membership_duplicate_and_day_session_amount.sql",
          "Runtime suites cover membership start, Day Session/Steam, Billing, Attendance, session packages and continuity/access; mobile browser and responsive 390×844 smoke checks passed",
          "Typecheck, production build and hosted artifact provenance checks passed; lint has 0 errors and one existing non-blocking Fast Refresh warning",
        ],
      },
      {
        title: "Deployment & Access Model",
        description:
          "A controlled pilot was previously deployed and validated. The separate public demo was deployed and verified using synthetic records. The last documented operational environment was paused; current reactivation and production acceptance are not verified.",
        details: [
          "Previously deployed operational pilot; current reactivation is not verified",
          "Source repository remains private and no public repository CTA is exposed",
          "No multiple-gym adoption, revenue, impact metrics or commercial-scale claims are made",
        ],
      },
    ],
    architecture:
      "GymBolt uses a React/TypeScript/Vite frontend on Cloudflare Pages with Supabase Auth, PostgreSQL, RLS and PostgreSQL RPCs enforcing role-aware operational boundaries.",
    architectureDetails: [
      "Admin, Staff and Member roles have separated navigation, permissions and record visibility",
      "Transactional/RPC-backed operations are used where authoritative membership, payment and entitlement transitions require consistency",
      "Backups, migration replay/validation and integrity checks supported controlled hosted changes during the previously validated pilot",
    ],
    capabilities: [
      "Admin / Staff / Member role separation with RLS privacy boundaries",
      "Member registration, Member Applications, No Package / Not Started registration and Start Membership workflow",
      "Membership plans, session packages and governed subscription transitions",
      "Invoice to exact payment to membership activation/renewal lifecycle",
      "Time In / Time Out attendance, attendance history and session consumption tracking",
      "Locker assignment/release with occupied and available states",
      "Invoices, partial payments, receipts, standalone services, cashbook, expenses, trainer payments, income and net tracking",
      "Secure responsive Member Portal for memberships, sessions, visits, billing, profile, classes/bookings and announcements",
      "Classes, trainers, inventory and announcements",
      "Light, dark and system themes across responsive admin/staff/member experiences",
    ],
    paymentWorkflow:
      "Invoice creation is not entitlement. GymBolt requires authoritative exact payment settlement before subscription activation, renewal or future membership transition changes are applied.",
    paymentWorkflowDetails: [
      "Invoice created to exact payment recorded/settled to receipt persisted to membership transition evaluated",
      "Authoritative invoice/payment state prevents entitlement changes based only on invoice creation",
      "Session consumption and remaining-session tracking follow governed entitlement rules",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase PostgreSQL",
      "Supabase Auth",
      "Row Level Security",
      "PostgreSQL RPCs",
      "Cloudflare Pages",
      "Brevo SMTP",
      "GitHub",
    ],
    cardTechnologies: ["React", "TypeScript", "Supabase", "PostgreSQL", "RLS", "Cloudflare Pages"],
    verifiedOutcomes: [
      "Previously deployed and validated controlled pilot; separately deployed public demo",
      "Hosted Admin, Staff and Member experiences backed by Supabase Auth and PostgreSQL/RLS",
      "Pilot-safe iteration supported by backups, migration validation, integrity checks and isolated QA records",
    ],
    currentStatusHeading: "Current Status & Limitations",
    currentStatus:
      "GymBolt has a separately deployed public demo and previously deployed controlled-pilot workflows. The last documented operational pilot environment was paused. A subsequent production reactivation or commercial release has not been verified.",
    currentStatusDetails: [
      "Production M-Pesa is not active",
      "Receipt-email delivery is intentionally disabled",
      "Source repository remains private; no public repository CTA is exposed",
      "Member self-service QR attendance and access-control hardware integration are not claimed",
      "No multiple paying gyms, broad rollout, customer revenue, adoption metrics or measured business impact is claimed",
      "Not presented as a completed commercial product or production-scale SaaS",
      "Last documented operational pilot backend was paused; reactivation remains unverified",
    ],
    roadmap:
      "Verify operational pilot reactivation and acceptance before representing GymBolt as production-deployed, then continue receptionist-led improvements and release checks.",
    roadmapDetails: [
      "Continue validating real membership, attendance, billing, locker and member-portal workflows",
      "Maintain backup, migration replay/validation and data-integrity discipline during hosted changes",
      "Future opportunities such as production M-Pesa, QR attendance, hardware integrations or multi-gym rollout are not presented as implemented",
    ],
    role:
      "I designed the system architecture, modelled the operational workflows and built the responsive Admin, Staff and Member experiences for the live pilot.",
    roleDetails: [
      "Implemented membership, billing, attendance, session entitlement, locker and cashbook rules",
      "Designed privacy and authorization boundaries with Supabase Auth, PostgreSQL and RLS",
      "Built secure member self-service visibility across membership, sessions, visits, billing and profile data",
      "Managed migrations, hosted validation, backups, QA isolation and pilot-safe iteration",
    ],
    callToAction:
      "Need a role-based operations platform with governed billing, secure member self-service and pilot-safe delivery? Let's discuss a similar project.",
    liveDemoStatus: "Isolated public demo: https://gymbolt-demo.pages.dev. Separate from operational pilot data.",
    repositoryStatus: "Private Repository",
    links: [
      {
        url: "https://gymbolt-demo.pages.dev",
        label: "View Live Demo",
        kind: "preview",
        primary: true,
      },
    ],
    featured: true,
  },
  {
    slug: "spice-harvest-ops",
    title: "Spice Harvest Ops",
    category: "Mobile-First Business Operations",
    status: "Production Deployed",
    statusVariant: "lime",
    shortDescription:
      "Production-deployed operations workspace for small-business orders, payment status, fulfilment and sales tracking.",
    publicCapabilities: [
      "Authenticated owner workspace",
      "Orders and catalogue-controlled totals",
      "Payment and fulfilment status tracking",
      "Sales history and dashboard views",
      "Secure operations API and database",
    ],
    cardDescription:
      "Production-deployed mobile-first operations system for a real small business, built around an existing WhatsApp Business workflow to manage orders, payments, fulfilment and daily sales through a secure Neon/PostgreSQL backend.",
    featuredDescription:
      "Production-deployed mobile-first operations system for a real small business, combining order, payment and fulfilment tracking with a secure Neon/PostgreSQL backend.",
    positioning:
      "Production-deployed for a real small-business workflow and available for owner use.",
    valueProposition:
      "WhatsApp Business remains the customer-facing ordering channel; Spice Harvest Ops is the private business-management layer for owner authentication, orders, payments, fulfilment and sales history.",
    overview:
      "Spice Harvest Ops is the production back-office operations system for The Spice Harvest Market and its owner, Mama Wangai. Customers continue to browse and place orders through WhatsApp Business, while the authenticated owner workspace manages the operational workflow after an order arrives.",
    problem:
      "Mama Wangai was mainly using WhatsApp chats and manual notes to track incoming orders, payment status, fulfilment, delivery progress, sales history and order notes. The missing capability was not another catalogue; it was a reliable private operations layer after an order arrived.",
    solution:
      "I built a secure mobile-first owner workspace that complements the established customer channel. It provides authenticated order management, catalogue-controlled totals, payment and fulfilment tracking, historical records, dashboard views and combined date/status filters.",
    solutionDetails: [
      "WhatsApp Business = customer-facing ordering channel",
      "Spice Harvest Ops = private business-management layer",
      "The system does not replace WhatsApp Business or duplicate its catalogue, cart, estimated-total and place-order workflow",
    ],
    caseStudySections: [
      {
        title: "Why I Did Not Replace WhatsApp Business",
        description:
          "The original concept was a separate customer-facing catalogue. Reviewing the existing workflow showed that WhatsApp Business already handled the catalogue, customer browsing, quantities/cart, estimated totals and place-order flow, so that idea was rejected as duplicate functionality.",
        details: [
          "Preserved the channel customers and the business already used",
          "Focused scope on incoming orders, payment, fulfilment, delivery progress and history",
          "Applied requirements discovery, product pivoting and scope control",
        ],
      },
      {
        title: "Production Workflow",
        description:
          "Customers order through WhatsApp Business. Mama Wangai records each incoming order in Spice Harvest Ops, tracks payment and fulfilment through Paid and Delivered states, and reviews current or historical activity.",
        details: [
          "Secure owner login, password recovery, session persistence/restoration, protected routes and logout",
          "Dashboard with live order/sales information, recent orders, activity metrics and a seven-day sales view",
          "Order creation with customer details, delivery location, product selection, quantity controls and automatic totals",
          "Payment and order status updates, including Paid and Delivered workflows",
          "Today, Yesterday, This Week, This Month and All filters combined with status filters",
        ],
      },
      {
        title: "Product & Order Data Integrity",
        description:
          "The active catalogue contains 25 real Spice Harvest products with current prices, 100g pack sizes, categories and active status. Orders use catalogue-controlled data and preserve historical sale facts when the catalogue changes.",
        details: [
          "Historical product-name, pack-size and price snapshots",
          "Quantity and line-total validation",
          "Transactional order creation with generated order numbers",
          "PostgreSQL functions, triggers, constraints, indexes and order-number sequence",
        ],
      },
      {
        title: "Production Architecture",
        description:
          "React 19/Vite browser → Neon Auth → authenticated Cloudflare Pages Functions API → Neon PostgreSQL. A provider-neutral frontend API adapter calls authenticated endpoints, while a centralized server-side repository owns database access.",
        details: [
          "React 19, TypeScript, Vite, Tailwind CSS and Lucide frontend",
          "Cloudflare Pages Functions API boundary with no direct browser database access",
          "Neon PostgreSQL schema with transactional functions and integrity controls",
          "Cloudflare Pages production hosting",
        ],
      },
      {
        title: "Authentication & Security",
        description:
          "Neon Auth provides email/password owner access, session persistence/restoration, logout and password recovery. Cloudflare Pages Functions verify JWTs against JWKS and enforce the immutable owner identity before business data is accessed.",
        details: [
          "DATABASE_URL and immutable owner identity remain server-side only",
          "No database credentials or owner identifier in the browser bundle",
          "Unauthenticated requests return 401; authenticated non-owner requests return 403",
          "No public signup UI, direct browser database access or runtime Supabase dependency",
        ],
      },
      {
        title: "Supabase → Neon Migration",
        description:
          "The original Supabase PostgreSQL, Supabase Auth and browser Data API/RPC runtime was fully migrated to Neon PostgreSQL, Neon Auth and a trusted Cloudflare Pages Functions API boundary.",
        details: [
          "Recreated the schema and migrated products, orders and order items",
          "Preserved the order-number sequence and replaced authentication while retaining the existing owner password",
          "Cut the frontend over to the provider-neutral API after staging validation",
          "Removed Supabase from production runtime while preserving it as a rollback snapshot/backup",
        ],
      },
      {
        title: "Production Cutover & Data Preservation",
        description:
          "Pre-cutover migration preserved 25 products, 5 orders and 9 order items. Production acceptance then created one additional test order successfully, bringing verification totals to 25 products, 6 orders and 10 order items.",
        details: [
          "Verified production order number SH-1058 and next sequence value SH-1059",
          "Historical snapshots, totals and sequence continuity were preserved",
          "Counts are engineering acceptance evidence, not adoption or traction metrics",
          "The production test order is not presented as customer revenue",
        ],
      },
      {
        title: "Mobile UX",
        description:
          "The primary validated target is 375 × 812, approximately an iPhone 13 mini-sized viewport, with larger mobile, tablet and desktop layouts also checked.",
        details: [
          "Touch-friendly quantity controls refined through real-device testing",
          "Desktop sidebar, mobile navigation and responsive forms/cards",
          "Safe long-text handling and responsive sales chart",
          "No page-level horizontal overflow",
        ],
      },
      {
        title: "Production Validation",
        description:
          "Final acceptance verified owner login with the existing password, session restoration, dashboard and catalogue data, migrated records, order creation, Paid and Delivered updates, refresh persistence, combined filters, logout and subsequent login.",
        details: [
          "375 × 812 responsive acceptance passed",
          "API authorization returned 401 unauthenticated, 403 for authenticated non-owner access and success for owner access",
          "Application lint, build, Cloudflare Functions checks/compilation and frontend secret scan passed",
          "The application repository working tree was clean at final acceptance",
        ],
      },
      {
        title: "Current Scope / Claim Boundaries",
        description:
          "This is a production-deployed, client-ready implementation for one real small-business workflow. Deployment and acceptance evidence do not establish scale, long-term impact or broad commercial traction.",
        details: [
          "No revenue-growth, efficiency-percentage, adoption-scale or customer-revenue claim",
          "No M-Pesa, WhatsApp API, inventory, multi-tenancy or customer-portal claim",
          "No advanced analytics, production-scale SaaS or multiple-client claim",
          "Supabase is a preserved rollback snapshot/backup, not the active runtime",
        ],
      },
    ],
    capabilities: [
      "Owner authentication and protected operations workspace",
      "Transactional catalogue-controlled order creation",
      "Payment, fulfilment and historical order tracking",
      "Combined date and status filtering",
      "Live dashboard and seven-day sales view",
      "Secure Cloudflare Functions API and Neon PostgreSQL backend",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Lucide",
      "Neon PostgreSQL",
      "Neon Auth",
      "PostgreSQL",
      "Cloudflare Pages Functions",
      "JWT/JWKS authorization",
      "Cloudflare Pages",
      "Git",
      "GitHub",
    ],
    cardTechnologies: ["React 19", "TypeScript", "Neon", "PostgreSQL", "Pages Functions", "Cloudflare Pages"],
    role:
      "I led the project from workflow discovery and product pivot through secure architecture, migration, production cutover, deployment and client implementation.",
    roleDetails: [
      "Requirements discovery, workflow analysis, product pivoting, scope control and mobile-first UX",
      "React/TypeScript frontend engineering, API design and Cloudflare Pages Functions",
      "PostgreSQL modelling, functions, triggers, constraints, indexes and transactional workflows",
      "Neon Auth architecture, JWT authorization and secure server-side secret handling",
      "Supabase → Neon data migration, sequence preservation, rollback planning and production cutover",
      "Real-device testing, deployment and client implementation",
    ],
    currentStatusHeading: "Current Status",
    currentStatus:
      "Production Deployed. Production-deployed for a real small-business workflow and available for owner use.",
    currentStatusDetails: [
      "Neon Auth and Neon PostgreSQL are the active production services",
      "Authenticated Cloudflare Pages Functions form the API boundary",
      "Supabase → Neon migration and production cutover complete",
      "Client-ready implementation without unsupported scale or impact claims",
    ],
    callToAction:
      "Need a focused operations system that complements the tools your business already uses? Let’s discuss the workflow before deciding what software to build.",
    liveDemoStatus: "https://spice-harvest-ops.pages.dev",
    repositoryStatus: "Private Repository",
    links: [
      {
        url: "https://spice-harvest-ops.pages.dev",
        label: "Live Demo",
        kind: "preview",
        primary: true,
      },
    ],
    featured: true,
  },
  {
    slug: "essiedo-catalogue-pilot",
    title: "Essiedo Catalogue Pilot",
    category: "SME Social-Commerce Pilot",
    status: "Live Pilot",
    statusVariant: "lime",
    shortDescription:
      "Live catalogue pilot connecting social-media product discovery with structured browsing and product-specific WhatsApp enquiries.",
    publicCapabilities: [
      "Browse and filter available items",
      "Product detail and selection",
      "Product-specific WhatsApp enquiry handoff",
      "Responsive mobile-first catalogue",
      "Live pilot; commercial outcomes not claimed",
    ],
    positioning:
      "A client pilot exploring whether a structured web catalogue can improve the handoff between Instagram/WhatsApp product discovery and product-specific WhatsApp enquiries without replacing the seller's existing social-selling workflow.",
    overview:
      "Essiedo already sells through WhatsApp and Instagram. Social posting remains useful for product discovery and marketing, while the live catalogue adds a structured browsing layer where customers can filter available pieces, identify an exact product and carry that selection into a product-specific WhatsApp enquiry.",
    problem:
      "Social feeds and chat remain central to Essiedo’s selling workflow, but they do not provide the same structured way to browse available pieces and refer to one exact product during an enquiry. The pilot tests whether a lightweight catalogue improves that handoff without replacing the channels the seller already uses.",
    solution:
      "The pilot provides a focused catalogue experience that complements Instagram and WhatsApp. Customers browse and filter available pieces, choose a specific product and continue the enquiry through WhatsApp with the selected item identified.",
    solutionDetails: [
      "Instagram and WhatsApp remain the seller’s discovery, marketing and conversation channels",
      "The catalogue supplies structured product browsing rather than a replacement sales channel",
      "The selected product is retained in the handoff to a WhatsApp enquiry",
    ],
    caseStudySections: [
      {
        title: "Product Decision / Working With Social Selling",
        description:
          "The goal was not to build a conventional clothing ecommerce website. The pilot explores whether a structured catalogue can add useful product context between social discovery and a WhatsApp conversation while preserving Essiedo’s established selling workflow.",
        details: [
          "Social posting continues to support discovery and marketing",
          "Customers can filter available pieces and identify an exact product",
          "The selected product is carried into the product-specific WhatsApp enquiry",
          "Pilot evidence will inform whether a deeper seller-management V2 is justified",
        ],
      },
      {
        title: "Observed Pilot Activity",
        description:
          "Observed activity is reported separately from business outcomes. The pilot has generated workflow feedback, but it has not established sales, conversion, revenue or adoption results.",
        details: [
          "Essiedo has opened and reviewed the live catalogue",
          "The seller has started sharing the catalogue link through existing social channels",
          "Seller questions and feedback surfaced possible V2 requirements",
          "A separate user suggestion surfaced possible size-guidance functionality",
        ],
      },
      {
        title: "Potential V2 / Not Yet Implemented",
        description:
          "Possible next-stage features are discovery inputs only and are not part of the current pilot.",
        details: [
          "Seller-managed product uploads",
          "Marking one-off items sold",
          "New-arrival publishing",
          "Offer pricing",
          "Size guidance or a size chart",
        ],
      },
      {
        title: "Pilot Boundaries",
        description:
          "The catalogue is in live validation. Current evidence does not establish commercial success or justify claims about customer adoption volume or business impact.",
        details: [
          "No sales increase, conversion improvement or revenue claim",
          "No workload or productivity improvement claim",
          "No claim that the catalogue replaces WhatsApp or Instagram",
          "No V2 seller-management or size-guidance capability is described as implemented",
        ],
      },
    ],
    capabilities: [
      "Structured product catalogue browsing",
      "Available-piece filtering",
      "Exact product identification",
      "Product-specific WhatsApp enquiry handoff",
      "Responsive live pilot experience",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Pages"],
    cardTechnologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Pages"],
    currentStatusHeading: "Current Status",
    currentStatus:
      "Live Pilot / Validation Stage. Essiedo has reviewed the catalogue and begun sharing its link through existing social channels. Feedback is informing possible V2 scope, but no measured commercial outcome is claimed.",
    currentStatusDetails: [
      "Live catalogue deployed",
      "Seller review observed",
      "Initial social-channel sharing observed",
      "V2 ideas remain unimplemented",
    ],
    callToAction:
      "Exploring a lightweight digital layer around an existing sales workflow? Let’s discuss what should be validated before building a deeper platform.",
    liveDemoStatus: "https://essiedo-catalogue-pilot.pages.dev",
    links: [
      {
        url: "https://essiedo-catalogue-pilot.pages.dev",
        label: "Live Pilot",
        kind: "preview",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "house-of-original",
    title: "House of Original",
    category: "Commerce & Retail Operations Platform",
    status: "Production Deployed",
    statusVariant: "lime",
    shortDescription:
      "Mobile-first beauty retail storefront with stock-aware ordering, pickup and delivery options, and secure owner administration.",
    publicCapabilities: [
      "Product catalogue and search",
      "Stock visibility and overselling protection",
      "Cart and customer order creation",
      "Pickup, delivery zones and fees",
      "Secure admin for products, stock and orders",
    ],
    positioning:
      "A lightweight commerce and operations platform built by Benkai Systems to reduce repetitive retail workflows and centralize catalogue, stock, ordering and delivery operations.",
    valueProposition:
      "Built around the retailer’s real workflow so customers can browse and place orders directly while the owner manages products, stock, delivery areas and orders from one mobile-friendly system.",
    overview:
      "House of Original is a mobile-first commerce and operations platform built for a skincare, cosmetics and wellness retailer. It replaces several repetitive retail steps previously handled through social-media messaging with a self-service catalogue and ordering experience backed by stock-aware fulfilment, delivery configuration and authenticated owner administration.",
    problem:
      "The owner relied heavily on TikTok and Facebook messaging to answer repeated customer questions, manually check remaining stock and manually track customer orders. The business needed a direct customer ordering experience and one operational place to manage catalogue, stock, delivery and orders.",
    solution:
      "Benkai Systems built a mobile-first commerce and operations platform that lets customers browse and search products, see stock availability, add items to a cart and place pickup or delivery orders, while the owner manages products, stock, delivery zones and order operations through a secure private admin interface.",
    caseStudySections: [
      {
        title: "Customer Ordering",
        details: [
          "Mobile-first public storefront with responsive desktop support",
          "Product catalogue and search",
          "Skincare, Cosmetics and Wellness categories",
          "Product detail pages",
          "ETB/Birr pricing",
          "Real stock availability with low-stock and sold-out states",
          "Sold-out purchase protection",
          "Cart and customer details collection",
          "Pickup or destination-based delivery ordering",
          "Real order creation with unique order numbers",
        ],
      },
      {
        title: "Stock & Order Operations",
        details: [
          "Product CRUD and stock management",
          "Automatic stock deduction when an order is created",
          "Safe stock restoration when an order is cancelled",
          "Overselling protection",
          "Admin order management and order-status workflow",
          "Remaining-stock visibility",
        ],
      },
      {
        title: "Delivery Operations",
        details: [
          "Pickup and delivery options",
          "Destination-based delivery zones",
          "Admin-managed delivery fees",
          "Delivery-zone fee snapshots retained on historical orders",
        ],
      },
      {
        title: "Private Administration",
        description:
          "The authenticated private owner/admin portal separates full super-admin control from day-to-day admin operations. Super admins have full operational access and can manage, reset or disable admin accounts. Admins can manage products, stock, orders and delivery operations and access the operational dashboard.",
        details: [
          "Secure admin authentication",
          "Protected admin routes and APIs",
          "super_admin and admin role separation",
          "Mobile-friendly owner/admin interface",
          "Super-admin user-management capability",
        ],
      },
      {
        title: "Localization & UX",
        details: [
          "Ethiopia-oriented localization",
          "ETB/Birr monetary display",
          "Africa/Addis_Ababa user-facing time handling",
          "Clean loading, empty and error states",
          "Premium beauty/lifestyle direction using warm ivory/cream, soft gold and subtle nude/blush tones",
        ],
      },
    ],
    capabilities: [
      "Customer self-service catalogue, search, cart and ordering",
      "Stock-aware product availability and overselling protection",
      "Product, stock, order and delivery operations",
      "Pickup and destination-based delivery workflows",
      "Authenticated private owner/admin portal",
      "Role-separated super-admin and admin access",
    ],
    architecture:
      "The public React storefront is deployed through Cloudflare Pages, with Cloudflare Pages Functions handling application operations against Cloudflare D1. The private admin experience uses secure authentication and role-protected admin APIs against the same operational database, keeping customer-facing and owner-facing workflows separated.",
    architectureDetails: [
      "Public storefront → Cloudflare Pages → Pages Functions → Cloudflare D1",
      "Private admin → secure authentication → role-protected admin APIs → Cloudflare D1",
      "Lightweight Cloudflare-native architecture",
      "Public/customer and private/admin workflow separation",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Cloudflare Pages",
      "Cloudflare Pages Functions",
      "Cloudflare D1",
      "Wrangler",
    ],
    cardTechnologies: [
      "React",
      "TypeScript",
      "Cloudflare Pages",
      "Cloudflare D1",
      "Pages Functions",
    ],
    verifiedOutcomes: [
      "Built a mobile-first commerce and operations platform",
      "Digitized product, stock and order workflows",
      "Created a self-service customer ordering experience",
      "Implemented secure owner administration and stock-aware ordering",
      "Centralized several previously manual retail workflow steps",
    ],
    responsibilities: "Built and designed by Benkai Systems.",
    role:
      "Benkai Systems handled workflow discovery, product design, implementation, operational data modelling, deployment and validation.",
    currentStatus: "Authenticated private owner/admin portal.",
    repositoryStatus: "Private proprietary repository.",
    claimsNotToMake: [
      "No increased-revenue claim",
      "No increased-conversion claim",
      "No measured support-volume reduction claim",
      "No increased-sales claim",
      "No customer-adoption metric claim",
      "No payment-processing claim",
      "No automated WhatsApp support claim",
      "No AI/chatbot claim",
      "No Germany/import-management claim",
      "No customer-account claim",
      "No analytics-performance-gain claim",
      "Private proprietary repository",
    ],
    links: [
      {
        url: "https://house-of-original.pages.dev",
        label: "View Live Storefront",
        kind: "website",
        primary: true,
      },
    ],
    featured: false,
  },
  {
    slug: "benkai-collect",
    title: "Benkai Collect",
    category: "Waste Collection Operations & Billing Platform",
    status: "Production Deployed",
    statusVariant: "emerald",
    shortDescription:
      "Waste collection management platform for households, monthly billing, payment records and scheduled pickups.",
    publicCapabilities: [
      "Household and service-area management",
      "Calendar-month billing and first-month proration",
      "Cash and manually recorded M-Pesa payments",
      "Invoices, balances, allocations and credits",
      "Saturday collection scheduling and outcomes",
      "Role-based access and tenant-isolated records",
    ],
    positioning:
      "Production deployed; final operational acceptance pending. Enquiries only.",
    overview:
      "Benkai Collect is a multi-tenant operations and billing platform for private waste collection businesses in Kenya. It brings household records, monthly bills, payments and collection operations into one workspace.",
    problem:
      "Customer records, payment messages and collection logs can become scattered across notebooks and spreadsheets, making balances and collection outcomes difficult to track.",
    solution:
      "A central workspace for household and area management, monthly billing, manual payment recording, collection outcomes and controlled staff access.",
    capabilities: [
      "Household registration and collection-area management",
      "Idempotent calendar-month billing and eligible first-month proration",
      "Cash and manual M-Pesa recording, not verified merchant transactions",
      "Invoice/payment history, allocations and credits",
      "Saturday collection scheduling and completed/missed outcomes",
      "Business administrator and staff roles with tenant-scoped access",
      "Platform administration and business account controls",
    ],
    technologies: ["TypeScript", "Cloudflare Workers", "Neon PostgreSQL", "Brevo"],
    currentStatusHeading: "Production deployed; final acceptance pending",
    currentStatus:
      "The official production domain and platform administrator sign-in are verified. Final browser-session security checks and operational collection-outcome acceptance remain pending. Customer onboarding and general commercial availability are not yet authorized.",
    roadmap:
      "Complete remaining security and operational acceptance before authorizing customer onboarding. Live merchant M-Pesa integration and messaging automation are not advertised as available.",
    callToAction:
      "Interested in structured collection operations? Contact Benkai Systems to discuss your workflow; public onboarding is not open yet.",
    repositoryStatus: "Private Repository",
    claimsNotToMake: [
      "No general commercial launch or public self-service signup claim",
      "No paying-customer, customer-count, revenue, testimonial or measured-savings claim",
      "No automatic Safaricom-verified M-Pesa claim",
      "No active messaging automation claim",
      "No completed final operational/security acceptance claim",
      "Do not reveal internal production identifiers, accounts or credentials",
    ],
    links: [
      {
        url: "https://collect.benkaisystems.co.ke",
        label: "Visit Product Website",
        kind: "website",
        primary: true,
      },
    ],
    featured: true,
  },
  {
    slug: "quoteflows",
    title: "QuoteFlows",
    category: "Quotation & Client Workflow Software",
    status: "Production Deployed",
    statusVariant: "lime",
    shortDescription:
      "Mobile-first quotation management software for creating professional quotations, managing customer records and exporting branded PDF and high-resolution PNG documents.",
    publicCapabilities: [
      "Quotation creation, editing, finalization and history",
      "Reusable customer records and quotation templates",
      "Custom business branding and header photographs",
      "PDF and high-resolution PNG exports with field-specific validation",
      "Installable mobile web app with light and dark modes",
      "Subscription and access management with separate platform administration",
    ],
    positioning: "Production-deployed quotation SaaS with controlled customer onboarding.",
    overview:
      "QuoteFlows centralizes quotation preparation, customer records, document branding and subscription-based access in an installable web application. Business owners can prepare and manage quotations on mobile or desktop.",
    problem:
      "Repeated manual quotation preparation can make pricing, layouts and customer records harder to manage consistently.",
    solution:
      "A cloud-backed quotation workspace with reusable templates, saved customer details, automated quotation calculations, branded PDF and PNG exports, and field-specific validation to help users resolve document-generation errors.",
    capabilities: [
      "Create, edit, save and finalize quotations with reusable templates",
      "Manage customer records and quotation history",
      "Customize business branding and header photographs",
      "Download PDF and high-resolution PNG documents",
      "Identify fields that prevent document export",
      "Installable customer and administrator web apps",
      "Manual subscription payment verification and renewal administration",
      "Eligible Essential owners can export their quotation records",
    ],
    technologies: ["React", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Durable Objects", "PWA"],
    currentStatusHeading: "Production Deployed",
    currentStatus:
      "QuoteFlows is live on the Benkai Systems domain with a real pilot customer onboarded. The Essential package is deployed at KES 499 per month, with manual payment verification and renewal management. Professional and Business capabilities have been tested in staging but are not commercially released. Paid adoption and revenue are not claimed.",
    roadmap:
      "Continue controlled customer onboarding and validate Professional and Business capabilities before their commercial release.",
    repositoryStatus: "Private Repository",
    claimsNotToMake: [
      "No verified paid adoption, customer-count, revenue or measured-savings claim",
      "No general self-service signup or unrestricted public demo claim",
      "No automated M-Pesa collection claim",
      "No commercial availability claim for Professional or Business",
      "Do not disclose private customer information or internal administration details",
    ],
    links: [
      {
        url: "https://quotes.benkaisystems.co.ke/",
        label: "Open QuoteFlows",
        kind: "website",
        primary: true,
      },
    ],
    featured: false,
  },
] satisfies Project[]).sort(
  (a, b) =>
    (projectDisplayOrder.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
    (projectDisplayOrder.get(b.slug) ?? Number.MAX_SAFE_INTEGER),
);


// Retain historical case-study URLs without promoting archived work in Selected Work or the assistant.
export const projectCaseStudies: Project[] = allProjects;
export const projects: Project[] = allProjects.filter((project) => project.slug !== "pair-and-place-website-operations");
