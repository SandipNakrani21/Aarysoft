type ServiceExample = {
  title: string;
  context: string;
  approach: string;
  validation: string;
  handover: string;
  reference: { title: string; href: string };
};

/** Hypothetical planning scenarios; never presented as client case studies. */
export const serviceExamples: Record<string, ServiceExample> = {
  "custom-software-development": {
    title: "A stock reservation workflow",
    context: "Consider a distributor whose sales and warehouse teams reserve the same stock through separate spreadsheets. The useful starting point is the reservation process, rather than a list of screens. Identify who can reserve an item, when a reservation expires and what happens when an order changes.",
    approach: "A bounded first release could connect reservation, approval and cancellation around one authoritative inventory record. Keep the existing dispatch process where it works. Make exceptions visible to an operator instead of silently inventing a stock balance when two systems disagree.",
    validation: "Try two operators reserving the last available unit, an order cancelled after a pick list is printed and a repeated cancellation request. Agree on the expected result for each case. Check both the customer-facing status and the inventory record, rather than accepting a successful button click as proof.",
    handover: "The handover should explain record ownership, permission rules, exception handling and recovery. Preserve representative test records and a rollback procedure so a future change can be checked against the same workflow. This is a planning example, not a promise that every distributor needs a custom inventory system.",
    reference: { title: "Microsoft: application architecture fundamentals", href: "https://learn.microsoft.com/en-us/azure/architecture/guide/" },
  },
  "web-development": {
    title: "A supplier self-service portal",
    context: "Imagine a business that receives supplier documents by email and answers repeated questions about approval status. A portal may be useful when suppliers need an account, a document history and an understandable next action. A public information site alone would not need the same application architecture.",
    approach: "Start with one complete journey: sign in, prepare a submission, correct validation errors and see its status. Keep document ownership and review permissions explicit. A browser interface should explain an unavailable service without discarding the draft that someone has already written.",
    validation: "Test a keyboard-only submission, a narrow phone screen, an interrupted upload and a repeated submit action. Verify that a supplier cannot read another supplier's records. Permission enforcement belongs in the application service as well as the interface; hiding a link is not an access-control test.",
    handover: "Agree on supported browsers, content ownership, useful error messages and the deployment process. Include examples of empty, pending, rejected and completed states. Accessibility and failure recovery should be part of acceptance, rather than optional work after the attractive screens are signed off.",
    reference: { title: "W3C WAI: accessible forms", href: "https://www.w3.org/WAI/tutorials/forms/" },
  },
  "mobile-app-development": {
    title: "An offline field-visit checklist",
    context: "A field team may need to record an inspection where connectivity is unreliable. Before choosing native or cross-platform development, list what must work offline, which device features are necessary and which records can wait for a connection. A responsive web application should remain an option when it meets those requirements.",
    approach: "Represent local work clearly as pending, synchronized or requiring review. Define who owns the final record and how competing edits are resolved. Select storage and synchronization behavior for each supported operating system instead of assuming every platform handles background work identically.",
    validation: "Exercise a refused camera permission, an application closed during an upload and a connection restored after a long interruption. Repeat a synchronization attempt and check that it does not create duplicate work. The user should be able to distinguish a saved local draft from a record accepted by the shared system.",
    handover: "Provide a supported-device matrix, release instructions and a recovery path for failed synchronization. Document the conflict rules and keep test scenarios that can be repeated on physical devices. These checks define the proposed workflow; they are not evidence of a measured client deployment.",
    reference: { title: "Android Developers: offline-first architecture", href: "https://developer.android.com/topic/architecture/data-layer/offline-first" },
  },
  "ai-and-automation": {
    title: "A support-triage drafting assistant",
    context: "Consider an internal assistant that classifies incoming support requests and drafts a reply for review. The objective is a bounded operational task, not an unrestricted chatbot. Identify the authoritative source for order or account information and which requests must always go to a person.",
    approach: "Begin with representative, permitted examples and a separate evaluation set. Keep draft generation separate from sending messages or changing records. Show reviewers the information behind a draft, and define a fallback when relevant information is missing or contradictory.",
    validation: "Check incorrect classifications, unsupported statements, references to the wrong record and cases where the assistant should abstain. Record the corrections a reviewer makes and the time needed to resolve failures. A plausible sentence or an uncalibrated confidence number should not be treated as proof that an answer is correct.",
    handover: "Document evaluation cases, allowed actions, escalation ownership and the manual workflow that remains available. Recheck representative cases when a model, prompt or data source changes. A pilot should establish usefulness and risk with observed results before broader automation is considered, without promising a particular saving or accuracy percentage.",
    reference: { title: "NIST: AI Risk Management Framework 1.0", href: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf" },
  },
  "ui-ux-design": {
    title: "A business quotation journey",
    context: "Suppose customers begin a quotation form but repeatedly need help choosing an option or supplying the right information. Start by understanding the decision they are trying to make. The problem could be unclear wording, an unsuitable sequence or missing feedback rather than the visual style of the page.",
    approach: "Map one realistic task from entry to completion. Prototype the important states, including incomplete inputs, validation errors and a saved draft. Agree on the content needed for a decision before polishing decorative details. Explain which assumptions a research session is intended to test.",
    validation: "Ask representative users to complete the task using realistic information. Observe where they hesitate, make errors or need an explanation. Include keyboard use, touch targets, readable labels and focus behavior. Automated checks can help identify issues, but they do not replace observing whether people understand the interaction.",
    handover: "Provide component states, content guidance and annotated behavior that engineers can implement and test. Record the reasons behind important choices and any unresolved research questions. Judge the proposed design against task completion and clarity rather than declaring success from a polished mockup or a hypothetical conversion improvement.",
    reference: { title: "W3C WAI: involving users in evaluation", href: "https://www.w3.org/WAI/test-evaluate/involving-users/" },
  },
  "cloud-and-devops": {
    title: "A repeatable application release",
    context: "Imagine a team whose staging release succeeds but whose production application starts with different configuration. Begin by documenting build inputs, runtime settings and the person responsible for approving a release. A more complicated infrastructure platform will not automatically fix an unclear deployment process.",
    approach: "Create a repeatable path from checked source to a packaged application. Validate required settings before startup, keep credentials out of build output and define the health checks used to judge a deployment. Preserve an understood rollback path rather than relying on a manual reconstruction during an incident.",
    validation: "Try a deliberately mismatched configuration in a safe environment, a failed deployment and a restore from backup. Verify that failures are visible to the right operator. A passing build does not establish that the running production revision is correct, or that its dependency inventory matches the source that was audited.",
    handover: "Deliver an environment inventory, operational runbook and ownership for alerts, recovery and cost review. Agree on recovery expectations using the business requirements and test results. Do not substitute an untested uptime promise for evidence that the proposed release and recovery procedures actually work.",
    reference: { title: "AWS: operational excellence", href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html" },
  },
  "erp-and-crm": {
    title: "An order-to-dispatch record flow",
    context: "Consider a business where sales, stock management and dispatch each maintain their own version of an order. Before selecting or extending an ERP or CRM, identify the records each team needs and which system is authoritative for each field. Similar-looking customer or product names are not sufficient migration identifiers.",
    approach: "Map the journey from an approved order to a dispatch update. Define stable references, ownership and the exceptions that require review. Preserve a sensible existing product where it meets the need, and keep custom extensions focused on the gaps that matter to the business.",
    validation: "Use representative records to test duplicates, missing fields, partial deliveries and corrections. Reconcile source and destination records, including rejected rows, rather than reporting only how many rows were imported. Check that each role can perform its required task without receiving unnecessary access to other workflows.",
    handover: "Document field mappings, reconciliation reports and responsibility for correcting exceptions. Keep migration test cases and repeatable checks for important reports. The proposed workflow should have a clear operating owner after launch; a successful import or an attractive dashboard alone does not establish that its data is reliable.",
    reference: { title: "Microsoft: data management in implementation projects", href: "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management" },
  },
  "api-and-system-integration": {
    title: "An order and courier connection",
    context: "Suppose an order system requests a courier label and later receives delivery updates. The difficult cases include a timeout after the courier accepted a request, a duplicate callback and an older status arriving after a newer one. Define these cases before treating the happy-path API call as the complete integration.",
    approach: "Agree on identifiers, status ownership and how a failed operation is reconciled. Retry behavior depends on the provider's contract; a POST request is not automatically safe to repeat. When available, use a supported idempotency mechanism or look up the original operation before creating another label.",
    validation: "Simulate a response lost after acceptance, repeated event delivery and a provider outage in a safe test environment. Check that a repeated request does not create a second shipment, and that delayed events follow the agreed status rules. Failures should remain visible until resolved rather than disappearing from a log stream.",
    handover: "Provide contract examples, field mappings and an exception queue with a named operating role. Document rate limits, reconciliation and recovery steps. These planning checks do not guarantee that an external provider will always be available or that every API offers the same retry semantics.",
    reference: { title: "IETF RFC 9110: idempotent methods", href: "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2" },
  },
};
