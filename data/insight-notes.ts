export type ArticleNotes = {
  seoTitle: string;
  metaDescription: string;
  summary: string;
  takeaways: string[];
  example: { title: string; context: string; steps: string[]; workflow: [string, string, string]; check: string };
  references: { label: string; href: string }[];
};

/** Editorial examples, not measurements or descriptions of client engagements. */
export const articleNotes: Record<string, ArticleNotes> = {
  'choosing-build-versus-buy': {
    metaDescription: 'Build or buy software? Learn how to compare licence, integration, manual work and maintenance costs, and test your hardest workflow before you commit.',
    seoTitle: 'Build or Buy Software? A Decision Guide',
    summary: 'Buy software for processes that fit a standard product. Consider a custom build when a specific workflow differentiates the business and the cost of workarounds exceeds the cost of owning and maintaining that capability.',
    takeaways: ['Compare configuration, migration, support and ongoing manual work alongside licence costs.', 'Test the hardest real workflow before committing to a platform.', 'Keep a named owner for maintenance and a plan for exporting your data.'],
    example: {
      title: 'Comparing a repeated manual workaround',
      context: 'Illustrative calculation: a team spends five minutes re-entering each of 40 orders per working day. This is an assumption for the example, not a measured client result.',
      steps: ['Five minutes × 40 orders = 200 minutes, or 3 hours 20 minutes, each day.', 'Across 20 working days that is 4,000 minutes, or 66 hours 40 minutes. Multiply by your actual loaded hourly cost.', 'Compare that recurring cost with vendor configuration or an integration, and with the full build-and-maintain cost. Include error handling and changes to the source system.'],
      workflow: ['Measure manual work', 'Compare total costs', 'Trial the hardest case'],
      check: 'A preferred option should complete the real workflow, preserve required controls and make its operating costs visible. If a configuration-only trial does that, a custom build may not be justified.',
    },
    references: [{ label: 'Microsoft: application design principles and trade-offs', href: 'https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/' }],
  },
  'where-to-start-with-ai': {
    metaDescription: 'Where to start with AI: choose one measurable workflow, build a fair test set, keep a human review step and track errors and cost before you expand.',
    seoTitle: 'Where to Start With AI in Your Business',
    summary: 'Start an AI project with a bounded, measurable workflow, a representative test set and a human escalation path. Evaluate incorrect answers and running cost before expanding the workflow or allowing the system to take consequential actions.',
    takeaways: ['Define the task and acceptable errors before choosing a model.', 'Keep evaluation cases separate from examples used to tune the system.', 'Track task-level accuracy, escalation and cost rather than demo impressions.'],
    example: {
      title: 'An invoice-routing pilot with a safe boundary',
      context: 'Illustrative design: classify incoming invoices for a finance reviewer. The pilot suggests a queue; it does not approve an invoice or move money.',
      steps: ['Create a representative, permissioned set of invoices with expected queues, including ambiguous and unfamiliar vendors.', 'Keep a held-out subset for evaluation. Score the selected queue and whether the system correctly asks for review when information is missing.', 'Record mistakes, review time and cost per document. Adjust the process before giving the system more scope.'],
      workflow: ['Prepare test cases', 'Suggest a review queue', 'Review and evaluate'],
      check: 'Repeat the same held-out cases after every prompt, model or retrieval change. A lower average cost is not an improvement if important misroutes increase.',
    },
    references: [{ label: 'OpenAI: representative cases, expected outcomes and evaluation workflows', href: 'https://developers.openai.com/api/docs/guides/evals' }],
  },
  'core-web-vitals-are-an-engineering-problem': {
    metaDescription: 'Core Web Vitals explained for engineers: what LCP, INP and CLS measure, how to find the real bottleneck, and when to use lab or field data.',
    seoTitle: 'Core Web Vitals: An Engineering Guide',
    summary: 'Core Web Vitals describe loading, responsiveness and layout stability through LCP, INP and CLS. Use lab tests to diagnose a change and real-user field data to assess the experience; one Lighthouse run does not establish a field pass.',
    takeaways: ['Identify the actual largest content element before optimizing unrelated assets.', 'Reserve layout space for late-loading content and reduce unnecessary main-thread work.', 'Compare field and lab evidence separately, especially on mobile.'],
    example: {
      title: 'Investigating a slow product page',
      context: 'Illustrative investigation: a product page loads a large hero image and a third-party widget. No timings below are claimed for a live client site.',
      steps: ['Use a lab trace to identify the LCP element and distinguish image transfer time from render delay.', 'If the hero image is the bottleneck, serve an appropriately sized asset and verify its loading priority. If scripting blocks rendering, inspect that work instead.', 'Reserve the widget’s space, repeat the lab test under the same conditions, and monitor field LCP, INP and CLS when sufficient traffic is available.'],
      workflow: ['Identify the bottleneck', 'Change one cause', 'Recheck lab and field'],
      check: 'The change should address the observed cause without regressing responsiveness or layout stability. Missing field data should remain “not measured”, not a fabricated pass.',
    },
    references: [{ label: 'Google web.dev: Web Vitals definitions and measurement', href: 'https://web.dev/articles/vitals' }],
  },
  'design-systems-that-survive': {
    metaDescription: 'Design systems that last: how to combine shared tokens, reusable components, usage guidance and accessibility testing that teams can maintain.',
    seoTitle: 'Design Systems That Teams Can Maintain',
    summary: 'A maintainable design system combines shared tokens, reusable components, documented usage decisions and tested accessibility behavior. Its value is whether teams can ship consistent interfaces through the supported components as the product changes.',
    takeaways: ['Document when to use a component as well as its properties.', 'Build keyboard and focus behavior into the component contract.', 'Treat changes to tokens and interaction behavior as reviewed releases.'],
    example: {
      title: 'Defining a dialog beyond its appearance',
      context: 'Illustrative component contract: two screens need the same confirmation dialog. Sharing its colors alone would not share its behavior.',
      steps: ['Specify its accessible name, opening trigger, initial focus and close actions with the visual design.', 'Test keyboard navigation, containment of focus while open and focus restoration after closing.', 'Document a normal confirmation and a long-content example so teams can reuse the behavior instead of rebuilding it per screen.'],
      workflow: ['Agree on the contract', 'Test the interaction', 'Publish reusable usage'],
      check: 'Both screens should inherit the tested interaction. A visual match with different keyboard behavior is an incomplete implementation.',
    },
    references: [{ label: 'W3C WAI: ARIA Authoring Practices patterns', href: 'https://www.w3.org/WAI/ARIA/apg/patterns/' }],
  },
  'modernising-legacy-without-a-rewrite': {
    metaDescription: 'Modernise legacy software in stages: put a stable interface around one capability, compare results, plan data ownership and keep a rollback route.',
    seoTitle: 'Modernise Legacy Software Incrementally',
    summary: 'Incremental modernization places a stable interface around a legacy capability, replaces bounded behavior in stages and validates results before switching traffic. Plan reconciliation, rollback and ownership of data during the transition.',
    takeaways: ['Choose a bounded capability with an observable result.', 'Define which system owns writes during migration.', 'Reconcile data and rehearse rollback before switching traffic.'],
    example: {
      title: 'Replacing order-status reads before order writes',
      context: 'Illustrative migration: a legacy order system remains the source of truth while a new service is introduced for status queries.',
      steps: ['Put status reads behind an interface that can route to either implementation without changing callers.', 'Compare the new service’s output with the legacy record on representative cases. Keep writes in one authoritative system to avoid uncontrolled dual writes.', 'Switch a bounded set of reads only after reconciliation. Keep a tested route back to the original implementation until the new behavior is reliable.'],
      workflow: ['Introduce an interface', 'Compare both results', 'Switch with rollback'],
      check: 'Missing, delayed and cancelled orders should reconcile according to an explicit rule. Stop the rollout when a discrepancy cannot be explained.',
    },
    references: [{ label: 'AWS Prescriptive Guidance: the strangler fig pattern', href: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html' }],
  },
  'cloud-cost-is-an-architecture-decision': {
    metaDescription: 'Cloud costs start with ownership: learn how to allocate spend to services, check real usage and test savings without harming reliability or delivery.',
    seoTitle: 'Cloud Costs: Architecture and Ownership',
    summary: 'Cloud cost control starts with allocation and ownership. Connect spend to services and environments, inspect utilization and data movement, then test changes against workload and reliability requirements rather than reducing resources blindly.',
    takeaways: ['Allocate costs to an accountable team and service.', 'Use observed demand before changing capacity.', 'Measure the bill and service behavior after a change.'],
    example: {
      title: 'Giving a staging environment an operating schedule',
      context: 'Illustrative plan: a staging environment has no overnight users. This is a hypothesis to verify with its owners, not a guaranteed savings estimate.',
      steps: ['Identify all dependent resources and confirm whether jobs, remote teams or test pipelines need the environment outside office hours.', 'Schedule only suitable resources, with an owner, a manual wake-up path and an explicit startup dependency order.', 'Compare allocated spend across comparable periods and check missed jobs, startup failures and engineer waiting time.'],
      workflow: ['Allocate and inspect', 'Schedule with owners', 'Check cost and impact'],
      check: 'A lower bill should not hide failed background work or slower delivery. Keep resources running when the business dependency justifies it.',
    },
    references: [{ label: 'FinOps Foundation: allocation and cost ownership', href: 'https://www.finops.org/framework/capabilities/allocation/' }],
  },
  'integration-failures-should-be-loud': {
    metaDescription: 'Reliable integrations need safe retries and clear alerts. Learn how to prevent duplicate effects, handle failed messages and replay work safely.',
    seoTitle: 'Reliable Integrations: Retries and Alerts',
    summary: 'Reliable integrations need safe retries, bounded recovery and an accountable exception queue. Use a stable operation identifier to prevent duplicate effects, retry transient failures and alert on missing business outcomes rather than silently losing work.',
    takeaways: ['Treat duplicate delivery as an expected condition.', 'Distinguish transient errors from permanent validation failures.', 'Give failed messages an owner and a safe replay process.'],
    example: {
      title: 'Processing the same order event twice',
      context: 'Illustrative sequence: an order-created event has operation ID order-1042. The sender times out and delivers the event again.',
      steps: ['Persist an operation record and its result with the business change in one transaction, or use an equivalent design that prevents a crash between the two from duplicating the effect.', 'If order-1042 arrives again, return the recorded outcome. Retry a temporary service failure with bounded backoff; send a permanent invalid payload for review.', 'Keep the original operation ID during an authorized replay and verify that exactly one fulfillment record exists after duplicate and crash-recovery tests.'],
      workflow: ['Check operation ID', 'Apply one effect', 'Record or escalate'],
      check: 'Test duplicates, timeouts before and after commit, and recovery after a worker restart. A successful retry that creates a second shipment is a failure.',
    },
    references: [{ label: 'Microsoft Azure Architecture Center: retry pattern and idempotency considerations', href: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/retry' }],
  },
};
