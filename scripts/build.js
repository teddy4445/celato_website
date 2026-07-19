const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

const pages = [
  {
    file: "index.html",
    title: "Celato | Federated Intelligence for Real-World Evidence",
    description:
      "Celato enables governed research across distributed healthcare data environments without centralizing sensitive patient-level information.",
    body: homePage()
  },
  {
    file: "platform.html",
    title: "Celato Bridge | Governed Distributed Health-Data Research",
    description:
      "Explore Celato Bridge, a governed operating layer for distributed health-data research, query planning, local execution, and reproducible evidence.",
    body: platformPage()
  },
  {
    file: "life-sciences.html",
    title: "Celato for Life Sciences | Multi-Site Evidence Without Centralizing Patient Data",
    description:
      "Celato helps life-science teams define questions, refine cohorts, coordinate approvals, and run governed analyses across distributed clinical environments.",
    body: lifeSciencesPage()
  },
  {
    file: "hospitals.html",
    title: "Celato for Hospitals and Data Custodians | Local Control for Research",
    description:
      "Make clinical data research-ready, govern incoming research requests, and keep sensitive patient-level data under local control.",
    body: hospitalsPage()
  },
  {
    file: "how-it-works.html",
    title: "How Celato Works | From Research Question to Governed Evidence",
    description:
      "See how Celato coordinates researchers, custodians, policies, local computation, and approved outputs in a traceable workflow.",
    body: howItWorksPage()
  },
  {
    file: "request-demo.html",
    title: "Request a Celato Demo | Explore Your Research or Governance Scenario",
    description:
      "Tell Celato about your research, data, or governance goals and request a platform walkthrough.",
    body: requestDemoPage()
  },
  {
    file: "404.html",
    title: "Page Not Found | Celato",
    description: "The page may have moved, or the address may be incorrect.",
    body: notFoundPage()
  }
];

for (const page of pages) {
  fs.writeFileSync(path.join(root, page.file), layout(page), "utf8");
}

function layout(page) {
  const canonical = page.file === "index.html" ? "/" : `/${page.file}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeAttr(page.description)}">
  <meta property="og:title" content="${escapeAttr(page.title)}">
  <meta property="og:description" content="${escapeAttr(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="assets/og.png">
  <link rel="canonical" href="${canonical}">
  <title>${page.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="icon" type="image/x-icon" href="assets/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="assets/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png">
  <link rel="manifest" href="assets/site.webmanifest">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(page.file)}
  <main id="main">
    ${page.body}
  </main>
  ${footer()}
  <script src="main.js" defer></script>
</body>
</html>
`;
}

function header(current) {
  return `<header class="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
  <nav class="site-container flex h-[76px] items-center justify-between" aria-label="Primary navigation">
    <a href="index.html" class="flex min-h-11 items-center gap-3" aria-label="Celato home">
      <img src="assets/logo.png" alt="Celato" class="h-10 w-auto">
    </a>
    <div class="hidden items-center gap-6 lg:flex">
      ${desktopNav(current)}
    </div>
    <button class="btn btn-secondary lg:hidden" type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-menu">
      <span class="sr-only">Open menu</span>
      <span aria-hidden="true" class="block h-5 w-5">
        <span class="mt-1 block h-0.5 w-5 bg-ink-900"></span>
        <span class="mt-1.5 block h-0.5 w-5 bg-ink-900"></span>
        <span class="mt-1.5 block h-0.5 w-5 bg-ink-900"></span>
      </span>
    </button>
  </nav>
  <div id="mobile-menu" class="mobile-panel" data-mobile-menu>
    ${mobileNav()}
  </div>
</header>`;
}

function desktopNav(current) {
  const active = (file) => current === file ? " text-celato-blue" : "";
  return `<a class="nav-link${active("platform.html")}" href="platform.html">Platform</a>
  <a class="nav-link${active("life-sciences.html")}" href="life-sciences.html">Life Sciences</a>
  <a class="nav-link${active("hospitals.html")}" href="hospitals.html">Hospitals</a>
  <a class="nav-link${active("how-it-works.html")}" href="how-it-works.html">How It Works</a>
  <a class="btn btn-primary" href="request-demo.html">Request a Demo</a>`;
}

function mobileNav() {
  return `<div class="space-y-6">
    <div class="grid gap-2">
      ${["platform.html|Platform", "life-sciences.html|Life Sciences", "hospitals.html|Hospitals", "how-it-works.html|How It Works"].map(item => {
        const [href, label] = item.split("|");
        return `<a class="rounded-card px-3 py-3 font-semibold text-ink-900 hover:bg-cloud" href="${href}">${label}</a>`;
      }).join("")}
    </div>
    <a class="btn btn-primary w-full" href="request-demo.html">Request a Demo</a>
  </div>`;
}

function footer() {
  const columns = [
    ["Platform", [["Celato Bridge", "platform.html"], ["How It Works", "how-it-works.html"]]],
    ["Solutions", [["Life Sciences", "life-sciences.html"], ["Hospitals and Data Custodians", "hospitals.html"]]],
    ["Get Started", [["Request a Demo", "request-demo.html"]]]
  ];
  return `<footer class="bg-ink-900 text-white">
    <div class="site-container py-14 md:py-20">
      <div class="grid gap-10 lg:grid-cols-[1.25fr_2fr]">
        <div>
          <img src="assets/logo.png" alt="Celato" class="h-11 w-auto rounded bg-white px-2 py-1">
          <p class="mt-6 max-w-sm text-sm leading-7 text-white/70">Celato enables governed research across distributed healthcare data environments without centralizing sensitive patient-level information.</p>
          <a class="btn btn-dark-primary mt-6" href="request-demo.html">Request a Demo</a>
        </div>
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          ${columns.map(([title, links]) => `<div>
            <h2 class="text-sm font-semibold text-white">${title}</h2>
            <ul class="mt-4 space-y-3">
              ${links.map(([label, href]) => `<li><a class="text-sm text-white/65 hover:text-white" href="${href}">${label}</a></li>`).join("")}
            </ul>
          </div>`).join("")}
        </div>
      </div>
      <div class="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
        <p>Copyright <span data-year></span> Celato. All rights reserved.</p>
        <p>Research across organizations. Data under local control.</p>
      </div>
    </div>
  </footer>`;
}

function hero({ eyebrow, title, copy, primary, secondary, visual = "architecture", dark = false }) {
  const bg = dark ? "bg-dark-flow text-white" : "bg-governed";
  const titleClass = dark ? "display-lg text-white" : "display-lg";
  return `<section class="${bg} overflow-hidden">
    <div class="site-container grid gap-12 pb-16 pt-16 md:pb-24 md:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
      <div class="reveal">
        <h1 class="${titleClass} text-balance">${title}</h1>
        <p class="lead mt-6 ${dark ? "text-white/75" : ""}">${copy}</p>
        ${ctaRow(primary, secondary, dark)}
      </div>
      <div class="reveal hero-image-wrap">
        ${schemeImage(heroImageFor(visual), `${title} scheme figure`)}
      </div>
    </div>
  </section>`;
}

function ctaRow(primary, secondary, dark = false) {
  if (!primary && !secondary) return "";
  return `<div class="mt-8 flex flex-col gap-3 xs:flex-row">
    ${primary ? `<a class="btn ${dark ? "btn-dark-primary" : "btn-primary"}" href="${primary.href}">${primary.label}</a>` : ""}
    ${secondary ? `<a class="btn ${dark ? "btn-dark-secondary" : "btn-secondary"}" href="${secondary.href}">${secondary.label}</a>` : ""}
  </div>`;
}

function homeHero() {
  return `<section class="home-hero bg-governed overflow-hidden">
    <div class="site-container grid gap-12 pb-16 pt-16 md:pb-24 md:pt-24 lg:grid-cols-[1fr_0.95fr] lg:items-center">
      <div class="reveal">
        <h1 class="display-xl text-balance">Bring the question to the data</h1>
        <p class="lead mt-6">Celato enables governed research across distributed healthcare data environments without centralizing sensitive patient-level information.</p>
        ${ctaRow({ label: "Request a Demo", href: "request-demo.html" }, { label: "See How It Works", href: "how-it-works.html" })}
      </div>
      <div class="reveal hero-image-wrap">
        ${schemeImage("home-hero-scheme.png", "Static governed federated workflow scheme")}
      </div>
    </div>
  </section>`;
}

function schemeImage(file, alt, className = "") {
  return `<figure class="scheme-image ${className}">
    <img src="assets/${file}" alt="${escapeAttr(alt)}">
  </figure>`;
}

function heroImageFor(kind) {
  const map = {
    architecture: "platform-hero-marketing.png",
    query: "life-hero-marketing.png",
    control: "hospitals-hero-marketing.png",
    swimlane: "how-hero-marketing.png",
    demo: "home-hero-scheme.png"
  };
  return map[kind] || "home-hero-scheme.png";
}

function sectionHeader(eyebrow, title, copy, center = false, dark = false) {
  return `<div class="${center ? "mx-auto text-center" : ""} max-w-3xl">
    ${eyebrow ? `<p class="eyebrow ${dark ? "eyebrow-dark" : ""}">${eyebrow}</p>` : ""}
    <h2 class="section-title ${dark ? "text-white" : ""}">${title}</h2>
    ${copy ? `<p class="lead mt-5 ${dark ? "text-white/70" : ""}">${copy}</p>` : ""}
  </div>`;
}

function queryPlanVisual() {
  return schemeImage("platform-query-planning.png", "Static query planning and governance scheme", "reveal");
}

function controlCenterVisual() {
  return schemeImage("hospitals-control-center.png", "Static hospital custodian control scheme", "reveal");
}

function swimlaneVisual() {
  return schemeImage("how-swimlane.png", "Static workflow from question to approved evidence", "reveal");
}

function homePage() {
  return `${homeHero()}
  <section class="section bg-white">
    <div class="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
      ${sectionHeader(null, "Valuable evidence is distributed. Research workflows should be too.", "Healthcare data can support important scientific and clinical questions, but it is often spread across different organizations, systems, and governance environments. Traditional approaches require repeated preparation, custom extraction, and complex transfer processes.")}
      ${schemeImage("home-workflow-scheme.png", "Static distributed evidence workflow scheme", "reveal")}
    </div>
  </section>
  <section class="section bg-cloud">
    <div class="site-container">
      ${sectionHeader(null, "One governed bridge from research question to evidence", "Celato Bridge creates a coordinated research workflow across organizations while allowing each participant to maintain control of its own data environment.")}
      ${schemeImage("home-bridge-process.png", "Static governed bridge process scheme", "mt-12 reveal")}
      <div class="mt-10"><a class="btn btn-primary" href="platform.html">Explore Celato Bridge</a></div>
    </div>
  </section>
  <section class="section bg-white">
    <div class="site-container">
      ${sectionHeader(null, "Designed for researchers and data custodians", "Successful health-data collaboration requires value and control on both sides.")}
      <div class="mt-12 grid gap-6 lg:grid-cols-2">
        ${audiencePanel("Life Sciences", "Generate evidence without rebuilding the process every time", ["Faster cohort feasibility", "Reusable research definitions", "Consistent multi-site workflows", "Approved structured and unstructured signals", "Clear methodology and traceability"], "life-sciences.html", "Explore Life-Science Solutions")}
        ${audiencePanel("Hospitals", "Support more research while keeping control", ["Standardize once and reuse", "Review every request", "Reduce one-off extraction work", "Maintain local data control", "Improve transparency and auditability"], "hospitals.html", "Explore Hospital Solutions")}
      </div>
    </div>
  </section>
  ${workflowSection()}
  <section class="section bg-white">
    <div class="site-container">
      ${examplePanel()}
    </div>
  </section>
  <section class="section bg-dark-flow text-white">
    <div class="site-container">
      ${sectionHeader(null, "Control is part of the workflow", "Celato is designed around the principle that each organization should remain in control of its data, permissions, and participation.", false, true)}
      <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        ${["Data remains local", "Requests are reviewable", "Permissions are explicit", "The process is traceable"].map((title, i) => `<article class="dark-card reveal">
          <span class="status-pill border-white/15 bg-white/10 text-white">0${i + 1}</span>
          <h3 class="mt-5 text-xl text-white">${title}</h3>
          <p class="mt-3 text-sm text-white/68">${[
            "Sensitive patient-level data remains within the participating custodian environment.",
            "Each organization can inspect purpose, methodology, requested information, and expected output.",
            "Custodians define what may run, what may be used, and what may leave their environment.",
            "Questions, plans, approvals, executions, and outputs are recorded and versioned."
          ][i]}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>
  `;
}

function audiencePanel(kicker, title, bullets, href, label) {
  return `<article class="audience-panel rounded-panel border border-slate-200 bg-white p-7 shadow-celatoSm">
    <p class="text-sm font-semibold uppercase tracking-[0.04em] text-celato-blue">${kicker}</p>
    <h3 class="mt-4 text-2xl">${title}</h3>
    <ul class="mt-6 space-y-3">
      ${bullets.map(b => `<li class="flex gap-3 text-[15px] text-slate-600"><span class="mt-2 h-2 w-2 rounded-full bg-celato-aqua"></span><span>${b}</span></li>`).join("")}
    </ul>
    <a class="btn btn-secondary mt-7" href="${href}">${label}</a>
  </article>`;
}

function workflowSection() {
  return `<section class="section bg-cloud">
    <div class="site-container">
      ${sectionHeader(null, "From research question to approved evidence", "Celato coordinates a controlled path from the first question to the final approved output.")}
      ${workflowGraph()}
      <div class="mt-10"><a class="btn btn-primary" href="how-it-works.html">View the Full Workflow</a></div>
    </div>
  </section>`;
}

function workflowGraph() {
  return schemeImage("home-approved-evidence.png", "Static process from research question to approved evidence", "mt-12 reveal");
}

function platformLayersFigure() {
  return schemeImage("platform-layers.png", "Static Celato Bridge platform layers scheme", "mt-12 reveal");
}

function beforeAfterFigure() {
  return schemeImage("hospitals-standardize.png", "Static hospital standardization scheme", "mt-12 reveal");
}

function examplePanel() {
  return scenarioFigure({
    title: "A consistent study across multiple clinical environments",
    copy: "A research team compares five-year outcomes between two treatment groups among women over the age of 50. Outputs may include approved cohort counts, summaries, estimates, uncertainty measures, and a traceable research record.",
    note: "Scenario only. No patient-level data is centralized."
  });
}

function scenarioFigure({ title, copy, note, image = "home-study-scheme.png" }) {
  return `<figure class="scheme-image study-image reveal">
    <img src="assets/${image}" alt="${escapeAttr(title)} scheme">
    <figcaption>
      <h2>${title}</h2>
      <p>${copy}</p>
      <span>${note}</span>
    </figcaption>
  </figure>`;
}

function platformPage() {
  return `${hero({
    eyebrow: "The Celato platform",
    title: "A governed operating layer for distributed health-data research",
    copy: "Celato Bridge connects research questions, clinical data environments, institutional governance, and reproducible evidence in one coordinated platform.",
    primary: { label: "Request a Platform Walkthrough", href: "request-demo.html" },
    visual: "architecture"
  })}
  <section class="section bg-white">
    <div class="site-container">
      ${sectionHeader(null, "One platform. Four connected layers.", "Celato Bridge brings together the people, processes, and systems required to run distributed research responsibly.")}
      ${platformLayersFigure()}
    </div>
  </section>
  ${splitSection("Create a reusable research foundation", "Clinical information is often difficult to reuse because it is stored across different systems, formats, and documents. Celato helps organizations create a consistent research-ready layer that can support multiple studies over time while the underlying data remains under local control.", ["Standardized definitions", "Mapped clinical concepts", "Approved variables", "Structured information from documents", "Versioned research logic"], "data")}
  <section id="query-planning" class="section bg-white">
    <div class="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>${sectionHeader(null, "Make every research workflow clear before it runs", "Celato helps translate a research question into a structured and reviewable plan. AI may assist with preparation, but authorized teams remain responsible for review and approval.")}</div>
      ${queryPlanVisual()}
    </div>
  </section>
  ${splitSection("Run approved analyses where the data already lives", "Rather than transferring patient-level information into a central repository, Celato coordinates approved workflows across participating environments.", ["Local data", "Permissions", "Participation", "Execution environment", "Outputs allowed to leave"], "node", true)}
  ${splitSection("A shared view of requests, approvals, and responsibilities", "Celato provides a transparent workspace for coordinating research across organizations. Authorized users can review incoming requests, purpose, requested variables, methodology, reviewers, output restrictions, history, and version changes.", ["Incoming requests", "Required reviewers", "Approval status", "Output restrictions", "Request history"], "shield")}
  ${splitSection("Evidence supported by a complete research record", "Celato links approved outputs to the research question, cohort definition, query plan, data version, approval record, execution date, analytical method, and assumptions.", ["Research question", "Cohort version", "Query-plan version", "Data-source version", "Approval history"], "output", true)}
  ${splitSection("Designed to work with existing environments", "Celato is designed to connect with systems and processes already used by participating organizations. Specific integrations should be presented only when formally supported.", ["Clinical data warehouses", "Common healthcare data models", "Document repositories", "Analytical environments", "Identity and access systems"], "data")}`;
}

function splitSection(title, copy, bullets, iconName = "node", cloud = false) {
  return `<section class="section ${cloud ? "bg-cloud" : "bg-white"}">
    <div class="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>${sectionHeader(null, title, copy)}</div>
      ${sectionFigure(title, bullets, iconName)}
    </div>
  </section>`;
}

function sectionFigure(title, items, iconName = "node") {
  return schemeImage(sectionImageFor(title), `${title} scheme`, "reveal");
}

function sectionImageFor(title) {
  const images = {
    "Create a reusable research foundation": "platform-foundation.png",
    "Run approved analyses where the data already lives": "platform-local-analysis.png",
    "A shared view of requests, approvals, and responsibilities": "platform-shared-approvals.png",
    "Evidence supported by a complete research record": "platform-research-record.png",
    "Designed to work with existing environments": "platform-integrations.png",
    "Refine the study before committing to a full workflow": "life-refine-study.png",
    "Define once. Review clearly. Reuse responsibly.": "life-define-review-reuse.png",
    "Work with more of the clinical record": "life-clinical-record.png",
    "Coordinate one research workflow across participating institutions": "life-institution-workflow.png",
    "A collaboration model that creates value for both sides": "life-collaboration-value.png",
    "More research requests should not mean more repeated work": "hospitals-request-load.png",
    "Core capabilities for custodians": "hospitals-custodian-capabilities.png",
    "Local deployment keeps boundaries visible": "hospitals-local-deployment.png",
    "Define the question": "how-define-question.png",
    "Build the query plan": "how-query-plan.png",
    "Review and approve": "how-review-approve.png",
    "Execute locally and return governed outputs": "how-local-execution.png"
  };
  return images[title] || "platform-layers.png";
}

function lifeSciencesPage() {
  return `${hero({
    eyebrow: "Solutions for life sciences",
    title: "Generate multi-site evidence without centralizing patient data",
    copy: "Celato helps life-science teams define research questions, evaluate cohort feasibility, coordinate with participating hospitals, and run governed analyses across distributed clinical environments.",
    primary: { label: "Discuss a Research Use Case", href: "request-demo.html" },
    visual: "query"
  })}
  ${tabLikeSection("Support evidence generation from feasibility to post-market research", ["Discovery and feasibility", "Clinical development", "HEOR and real-world evidence", "Safety", "Post-market evidence"])}
  ${splitSection("Refine the study before committing to a full workflow", "Celato can help research teams understand whether a proposed study is practical before a larger analysis begins.", ["Cohort availability", "Inclusion and exclusion criteria", "Endpoint availability", "Follow-up periods", "Data completeness", "Site-level coverage"], "plan")}
  ${splitSection("Define once. Review clearly. Reuse responsibly.", "Celato helps teams create consistent cohort definitions that can be reviewed, versioned, approved, and reused across participating environments.", ["Reviewed", "Saved", "Versioned", "Reused", "Rerun across approved environments"], "output", true)}
  ${splitSection("Work with more of the clinical record", "Important research signals may exist in both structured data and clinical documents. Where supported and approved, Celato can help organizations use information from approved sources.", ["Diagnoses", "Procedures", "Laboratory measurements", "Medication records", "Clinical notes", "Reports and documents"], "data")}
  ${splitSection("Coordinate one research workflow across participating institutions", "The research team defines the question and required evidence. Each hospital reviews the request according to its own policies. Approved analyses run locally, and permitted outputs are returned through a traceable workflow.", ["Sponsor or research team", "Celato orchestration layer", "Hospital governance teams", "Local analytical environments", "Governed evidence output"], "node", true)}
  ${splitSection("A collaboration model that creates value for both sides", "Hospitals are more likely to support research when the workflow respects their responsibilities and reduces repeated operational work.", ["Local data control", "Visible research purpose", "Explicit review and approval", "Reusable definitions", "Reduced one-off preparation", "Full traceability"], "shield")}
  ${exampleUseCase("Comparative outcomes across participating environments", "life-sciences")}`;
}

function hospitalsPage() {
  return `${hero({
    eyebrow: "Solutions for hospitals and data custodians",
    title: "Make clinical data research-ready without giving up control",
    copy: "Celato helps hospitals create a reusable foundation for research, coordinate incoming requests, and maintain authority over what runs and what leaves the local environment.",
    primary: { label: "Explore a Hospital Deployment", href: "request-demo.html" },
    visual: "control"
  })}
  ${splitSection("More research requests should not mean more repeated work", "Hospitals are increasingly asked to support research, but each request may introduce a new combination of data preparation, document review, governance, and technical coordination.", ["Inconsistent request formats", "Repeated data mapping", "Manual extraction work", "Disconnected approvals", "Limited reuse between studies", "Reduced visibility across teams"], "plan")}
  <section class="section bg-cloud">
    <div class="site-container">
      ${sectionHeader(null, "Standardize once and build on it", "Celato helps hospitals create a research-ready layer that can support multiple approved workflows over time.")}
      ${beforeAfterFigure()}
    </div>
  </section>
  ${splitSection("Core capabilities for custodians", "Celato treats hospitals and data owners as equal participants in the research workflow.", ["Standardize structured data", "Use approved unstructured signals", "Operationalize research questions", "Create reusable templates", "Trace every workflow"], "data")}
  <section class="section bg-white">
    <div class="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>${sectionHeader(null, "Give review teams a clear control center", "Authorized custodians can see incoming requests, research purpose, requested variables, analytical method, reviewers, approval status, and output restrictions.")}</div>
      ${controlCenterVisual()}
    </div>
  </section>
  ${splitSection("Local deployment keeps boundaries visible", "The exact deployment depends on institutional requirements. Celato should make clear where components run, what remains local, what information may leave, and how access can be paused or revoked.", ["What data stays local", "What information leaves", "Credential management", "Execution logging", "Access revocation"], "shield", true)}
  ${faqSection([
    ["Does raw data leave our environment?", "Celato is designed so sensitive patient-level data remains within the participating custodian environment. Approved outputs may leave according to policy."],
    ["Who approves a query?", "Each organization defines its own authorized reviewers and approval workflow."],
    ["Can we restrict variables or output types?", "Yes. The governance workflow should make permitted variables and output restrictions explicit before execution."],
    ["How is unstructured data handled?", "Where supported and approved, information from documents can be validated and used as governed research signals without moving the underlying documents outside the local environment."],
    ["Can we withdraw from a study?", "Participation and access should be controllable by the custodian according to institutional policy."],
    ["What infrastructure is required?", "The required infrastructure depends on the deployment model and should be discussed with technical, security, and governance teams."],
    ["Who owns derived definitions and outputs?", "Ownership and permitted reuse should be defined in the collaboration and governance process."]
  ])}`;
}

function howItWorksPage() {
  return `${hero({
    eyebrow: "How it works",
    title: "From research question to governed evidence",
    copy: "A transparent workflow coordinates researchers, custodians, policies, and local computation.",
    primary: { label: "Request a Workflow Demonstration", href: "request-demo.html" },
    visual: "swimlane"
  })}
  <section class="section bg-cloud">
    <div class="site-container">
      ${sectionHeader(null, "A traceable path from question to evidence", "The workflow separates research intent, query planning, custodian review, local execution, and approved output release so each participant can see the part they own.")}
      ${schemeImage("how-traceable-path.png", "Static traceable path from question to evidence", "mt-12 reveal")}
      <div class="mt-10"><a class="btn btn-primary" href="request-demo.html">Request a Workflow Demonstration</a></div>
    </div>
  </section>
  ${splitSection("Define the question", "Research teams start with a structured description of the study objective.", ["Population", "Exposure or treatment", "Comparator", "Outcome", "Time period", "Analytical objective"], "plan")}
  ${splitSection("Build the query plan", "Celato helps prepare a reviewable plan that shows data concepts, cohort logic, methods, requested outputs, assumptions, and warnings.", ["Required data concepts", "Cohort logic", "Transformations", "Statistical method", "Requested output", "Warnings"], "node", true)}
  ${splitSection("Review and approve", "Custodians inspect requests, modify permitted variables, apply minimum cohort rules, restrict output types, approve, reject, or request changes.", ["Inspect requests", "Modify permitted variables", "Apply minimum cohort rules", "Restrict output types", "Approve or reject"], "shield")}
  ${splitSection("Execute locally and return governed outputs", "Computation runs inside each participating environment. Only approved aggregates, features, models, or analytical results are returned.", ["Local computation", "Approved aggregates", "Permitted features", "Analytical results", "Versioned evidence"], "output", true)}
  <section class="section bg-white"><div class="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"><div>${sectionHeader(null, "Swimlane workflow", "The process keeps researcher actions, Celato coordination, and custodian decisions visible.")}</div>${swimlaneVisual()}</div></section>
  ${exampleUseCase("Multi-site study walkthrough", "workflow")}`;
}

function requestDemoPage() {
  return `<section class="section bg-governed">
    <div class="site-container">
      <div class="mb-10 max-w-3xl">
        <h1 class="display-lg">Request a demo</h1>
        <p class="lead mt-5">Tell us what you are trying to accomplish. You do not need to share sensitive data during the conversation.</p>
      </div>
      ${demoForm("Request My Demo")}
    </div>
  </section>`;
}

function demoForm(button, compact = false) {
  return `<form class="rounded-panel border border-slate-200 bg-white p-6 shadow-celatoMd" data-static-form novalidate>
    <div class="grid gap-5 ${compact ? "" : "md:grid-cols-2"}">
      ${field("name", "Name", "Your full name")}
      ${field("email", "Work Email", "Your work email address", "email")}
      ${field("organization", "Organization", "Your organization name")}
      ${field("role", "Role", "Your role or title")}
      <div><label class="form-label" for="org-type">Organization Type</label><select class="form-field" id="org-type" required><option value="">Select one</option><option>Life sciences</option><option>Hospital or data custodian</option><option>Research network</option><option>Academic institution</option><option>Other</option></select></div>
      <div><label class="form-label" for="interest">Main Interest</label><select class="form-field" id="interest" required><option value="">Select one</option><option>Cohort feasibility</option><option>Real-world evidence</option><option>Comparative effectiveness</option><option>Safety or post-market research</option><option>Hospital data operations</option><option>Federated analytics</option><option>Unstructured clinical data</option><option>Other</option></select></div>
      <div class="${compact ? "" : "md:col-span-2"}"><label class="form-label" for="message">Message</label><textarea class="form-field min-h-[140px]" id="message" required></textarea><p class="mt-2 text-sm text-slate-500">Tell us about your research, data, or governance goals. Do not include sensitive patient information.</p></div>
    </div>
    <button class="btn btn-primary mt-6 w-full" type="submit">${button}</button>
    <p class="mt-4 text-sm text-slate-600">By submitting this form, you agree that Celato may contact you regarding your request.</p>
    <div class="mt-5 hidden rounded-card border border-celato-aqua/40 bg-celato-aqua/10 p-4" data-form-success>
      <h2 class="text-lg">Thank you for contacting Celato</h2>
      <p class="mt-1 text-sm text-slate-600">We have received your request and will review the information provided. A member of the Celato team will contact you to discuss the most relevant next step.</p>
    </div>
  </form>`;
}

function field(id, label, placeholder, type = "text") {
  return `<div><label class="form-label" for="${id}">${label}</label><input class="form-field" id="${id}" type="${type}" placeholder="${placeholder}" required></div>`;
}

function notFoundPage() {
  return `<section class="section bg-governed"><div class="site-container text-center"><h1 class="display-lg">This page could not be found</h1><p class="lead mx-auto mt-5">The page may have moved, or the address may be incorrect.</p>${ctaRow({ label: "Return to Home", href: "index.html" }, { label: "Request a Demo", href: "request-demo.html" })}</div></section>`;
}

function tabLikeSection(title, items) {
  return `<section class="section bg-cloud"><div class="site-container">${sectionHeader(null, title, "")}${schemeImage("life-evidence-journey.png", `${title} scheme`, "mt-12 reveal")}</div></section>`;
}

function exampleUseCase(title, variant = "life-sciences") {
  const variants = {
    "life-sciences": {
      copy: "A sponsor explores whether an approved cohort definition can support a comparative outcomes question across several participating clinical environments before committing to the full evidence workflow.",
      figure: {
        title: "Feasibility without moving source data",
        copy: "The research team sees approved aggregate signals, site participation, and query-plan versions while each custodian keeps source records inside its own environment.",
        note: "Designed for sponsor-custodian collaboration.",
        image: "life-example.png"
      }
    },
    workflow: {
      copy: "The same request moves through definition, planning, review, execution, output approval, and evidence packaging with each decision recorded in context.",
      figure: {
        title: "Every handoff leaves a research record",
        copy: "Researchers, Celato coordination, and custodian teams work from one governed flow, reducing ambiguity about who approved what and which version produced the output.",
        note: "Built for transparent multi-party execution.",
        image: "how-study-walkthrough.png"
      }
    }
  };
  const selected = variants[variant] || variants["life-sciences"];
  return `<section class="section bg-cloud"><div class="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center"><div>${sectionHeader(null, title, selected.copy)}</div>${scenarioFigure(selected.figure)}</div></section>`;
}

function faqSection(items) {
  return `<section class="section bg-white"><div class="site-container">${sectionHeader(null, "Frequently asked questions", "")}<div class="mt-10 grid gap-4">${items.map(([q, a]) => `<details class="rounded-card border border-slate-200 bg-white p-5 shadow-celatoSm"><summary class="cursor-pointer text-lg font-semibold text-ink-900">${q}</summary><p class="mt-3 text-slate-600">${a}</p></details>`).join("")}</div></div></section>`;
}

function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
