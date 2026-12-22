export type ServiceGuidance = {
  fit: string;
  alternative: string;
  discovery: string;
  acceptance: string;
};

/** Decision guidance, not promises of project cost, timing or client results. */
export const serviceGuidance: Record<string, ServiceGuidance> = {
  "custom-software-development": {
    fit: "Your process is a business differentiator, or several teams repeatedly re-enter the same information because existing products cannot represent the workflow.",
    alternative: "A configurable existing product already covers the important workflow. Compare configuration, integration, licensing and ongoing support before choosing a custom build.",
    discovery: "Bring a real process example, the people who approve each step, current spreadsheets or systems, and the exceptions that create manual work. Identify which system owns each record.",
    acceptance: "Agree on representative end-to-end tasks, role permissions, error handling and a support owner. Measure current handling time and rework before setting an improvement target.",
  },
  "web-development": {
    fit: "Customers or staff need a shared browser application with workflows, accounts, integrations or frequently changing information across devices.",
    alternative: "A content-managed website or hosted commerce platform meets the need. A brochure site does not automatically require a custom application and its maintenance overhead.",
    discovery: "Bring the primary user journeys, content owners, browser requirements and any existing APIs. Separate what a first-time visitor needs from what a signed-in user needs.",
    acceptance: "Test complete user journeys, keyboard navigation, mobile layouts, loading behavior and recovery from network or API failures. Agree on performance budgets for the actual target devices.",
  },
  "mobile-app-development": {
    fit: "People need a mobile workflow with requirements such as offline capture, device integration or notifications. Confirm the actual device and operating-system needs before selecting an architecture.",
    alternative: "A responsive website or progressive web app can deliver the required experience. Compare browser capabilities, distribution, maintenance and app-store requirements before committing to native apps.",
    discovery: "Bring the supported devices, offline scenarios, required permissions and data-sync rules. Decide what users can do without connectivity and how conflicting edits should be resolved.",
    acceptance: "Test on representative physical devices, including permission refusal, interrupted connections, backgrounding and upgrades. Define recovery behavior so an interrupted sync does not silently lose work.",
  },
  "ai-and-automation": {
    fit: "A repetitive task has usable input data and a way to judge whether its output is correct. Begin with a bounded workflow whose mistakes can be detected and reviewed.",
    alternative: "A deterministic rule, search feature or ordinary integration solves the task more reliably. An AI model adds little value when the required behavior can be specified exactly.",
    discovery: "Bring representative inputs, permission to use the data, examples of unacceptable outputs and the person responsible for review. Define what the system must refuse or escalate.",
    acceptance: "Use an agreed evaluation set, record errors and review workload, and test failure and fallback paths. Measure task completion and review effort rather than presenting generated answers as verified facts.",
  },
  "ui-ux-design": {
    fit: "Users struggle to complete important tasks, different screens behave inconsistently, or a team needs to test a proposed workflow before investing in implementation.",
    alternative: "A small content or interaction correction resolves the problem. Start with evidence from the current journey rather than assuming that a complete visual redesign is necessary.",
    discovery: "Bring the user groups, priority tasks, existing screens, support questions and available research. Identify accessibility needs and which decisions a prototype must help resolve.",
    acceptance: "Test realistic tasks with representative users and record completion, errors and points of confusion. Check keyboard use, focus, labels and responsive behavior as part of the interaction design.",
  },
  "cloud-and-devops": {
    fit: "Releases depend on manual steps, environments drift, operational ownership is unclear, or reliability and cloud costs need a repeatable engineering approach.",
    alternative: "A managed platform or a focused configuration change meets the operating needs. More infrastructure and orchestration are not automatically better for a small application.",
    discovery: "Bring the deployment process, environment inventory, cost breakdown and recovery requirements. Identify the service owner, sensitive data boundaries and acceptable downtime before choosing tools.",
    acceptance: "Demonstrate deployment, rollback and restore procedures in the agreed environment. Check useful alerts and access boundaries, and compare ongoing costs against a recorded baseline.",
  },
  "erp-and-crm": {
    fit: "Sales, operations or finance teams use disconnected records and need a shared workflow with clear ownership, approval steps and reporting definitions.",
    alternative: "An existing ERP or CRM product can be configured to support the core process. Compare that option with extensions and integration before replacing established systems.",
    discovery: "Bring example records, reporting definitions, approval rules and an inventory of systems that exchange data. Decide which platform is authoritative for customers, orders and financial records.",
    acceptance: "Reconcile migrated and synchronized records, test permission boundaries and exercise exception workflows. Agree on how duplicate, missing or conflicting records are identified and corrected.",
  },
  "api-and-system-integration": {
    fit: "Two or more systems need reliable data exchange, and manual exports or duplicate entry create delays, inconsistent records or avoidable reconciliation work.",
    alternative: "An existing connector provides the required mapping, access controls and failure handling. Check those capabilities before commissioning a bespoke integration.",
    discovery: "Bring API documentation, data owners, sample payloads and operational limits. Define source-of-truth rules, field mappings and responsibility for failures on each side.",
    acceptance: "Exercise retries, duplicate messages, out-of-order updates and provider outages. Check idempotency, reconciliation and visible failure queues so unsuccessful changes do not disappear silently.",
  },
};
