export type ArticleDetails = {
  /** Further body blocks, in the same format as `Post.body`. */
  sections: string[];
  faqs: { question: string; answer: string }[];
};

/** Reference depth and direct answers for each guide. General engineering
 * guidance only: no client results, named experts or measured outcomes. */
export const articleDetails: Record<string, ArticleDetails> = {
  "choosing-build-versus-buy": {
    sections: [
      "## What does it really cost to own custom software?",
      "The first release is only part of the cost of a custom system. Someone has to host it, patch its dependencies, fix defects, answer user questions and adapt it when a connected product changes. Ask for those costs before approving a build, and name the person or supplier responsible for each one.",
      "Buying has running costs too. Licence fees usually grow with users or usage, configuration needs an administrator, and every customisation has to survive the vendor's next release. Compare both options over the same period, such as three to five years, rather than comparing a build price with one year of licences.",
      "## When is a hybrid approach the better answer?",
      "Many projects are neither a pure build nor a pure purchase. A standard product can hold the generic records, such as accounts, contacts and invoices, while a small custom application handles the one workflow that makes the business different. An integration keeps the two in agreement.",
      "This keeps custom code small, which keeps maintenance small. It works only when each record has one clear owner. If a customer address can be edited in both systems, decide which one wins before the first line of code is written.",
      "## Which questions should you put to a vendor?",
      "Ask to see your hardest real case running in the product, not a prepared demonstration. Ask how you would export every record if you left, in which format, and whether attachments and history are included. Ask what happens to your customisations during an upgrade, and which limits apply to the API your integrations depend on.",
      "The answers matter more than the feature list, because they describe the relationship you will have with the product after the contract is signed.",
    ],
    faqs: [
      { question: "Is it cheaper to build or buy software?", answer: "Buying is usually cheaper for a process that fits a standard product. Building can cost less over time when licences, configuration and daily workarounds together exceed the cost of building and maintaining a focused application. Compare both over the same three to five year period." },
      { question: "When should a business choose custom software?", answer: "Choose custom software when the workflow gives the business an advantage, existing products cannot support it without heavy workarounds, and you have a named owner and a budget for maintenance after launch." },
      { question: "Can we start with a product and build later?", answer: "Yes. Starting with a configured product is a practical way to learn what you need. Keep your data exportable and avoid deep customisation, so that moving a single workflow to custom software later remains possible." },
    ],
  },
  "where-to-start-with-ai": {
    sections: [
      "## Which business processes suit a first AI project?",
      "Good candidates share four traits. The task happens often, its inputs already exist in digital form, a person can recognise a correct answer quickly, and a mistake can be caught before it causes harm. Sorting incoming documents, drafting replies for a person to approve and searching internal documentation usually qualify.",
      "Poor first candidates are rare tasks, tasks where experts disagree about the right answer, and tasks where an error reaches a customer or a bank account immediately. Those may be possible later, once you have evidence of how the system behaves.",
      "## Do you need AI, or a simpler rule?",
      "If you can write the decision as a short list of conditions, write the rules. They are cheaper to run, easier to test and give the same result every time. AI earns its place where inputs vary too much for rules, such as free text, scanned documents or images.",
      "The two often work together. A rule can handle the clear cases, a model can suggest an answer for the rest, and a person can review anything below an agreed confidence level or above an agreed value.",
      "## How should you prepare your data?",
      "Check three things before building: whether you are allowed to use the data for this purpose, whether it represents real cases including messy ones, and whether someone can label the correct answer. A small, carefully reviewed set is more useful for evaluation than a large one nobody has checked.",
      "Remove personal details the task does not need, and record where each example came from. If you use an external model provider, confirm how it stores and uses the text you send.",
    ],
    faqs: [
      { question: "What is the best first AI project for a small business?", answer: "Start with a frequent, low-risk task that a person already checks, such as sorting incoming enquiries, extracting fields from invoices or searching internal documents. The value is easy to measure and mistakes are caught before they matter." },
      { question: "How do you measure whether an AI pilot is working?", answer: "Record the current time, error rate and cost first. Then test the system on a fixed set of cases it has not been tuned on, and track correct answers, cases sent for human review and cost per task." },
      { question: "Does an AI system need human review?", answer: "Yes, whenever an incorrect answer has consequences. Keep a person in control of payments, contractual, medical, legal or customer-facing decisions, and design a clear path for uncertain cases to reach them." },
    ],
  },
  "core-web-vitals-are-an-engineering-problem": {
    sections: [
      "## What are the Core Web Vitals thresholds?",
      "Google defines three metrics, assessed at the 75th percentile of real page visits. Largest Contentful Paint measures loading and is good at 2.5 seconds or less. Interaction to Next Paint measures responsiveness and is good at 200 milliseconds or less. Cumulative Layout Shift measures visual stability and is good at 0.1 or less.",
      "The 75th percentile matters. It means three out of four visits must meet the target, so a page that is quick on an office laptop can still fail because of slower phones and networks.",
      "## What usually causes a poor score?",
      "A slow LCP often comes from a slow server response, a large image discovered late, or styles and scripts that block rendering. A poor INP usually comes from long JavaScript tasks that keep the main thread busy when a visitor taps. A high CLS typically comes from images without dimensions, late banners and fonts that change the size of text when they load.",
      "Each cause has a different fix, so diagnose before changing anything. Compressing images will not help a page whose main problem is a two-second script.",
      "## How do you keep a site fast after launch?",
      "Set a budget for page weight and script size, and check it in the build so that a regression is caught before release. Review third-party tags on a schedule, because each one adds work that your team does not control. Watch field data after significant releases, and give one person responsibility for responding when it changes.",
      "Performance declines gradually when nobody owns it. A small automatic check is more reliable than an occasional clean-up project.",
    ],
    faqs: [
      { question: "What are good Core Web Vitals scores?", answer: "A good result is an LCP of 2.5 seconds or less, an INP of 200 milliseconds or less and a CLS of 0.1 or less, each measured at the 75th percentile of real visits." },
      { question: "Why does my Lighthouse score differ from Search Console?", answer: "Lighthouse runs one simulated visit on a test device. Search Console reports field data from real Chrome users over a rolling 28-day period. Use Lighthouse to diagnose and field data to judge the actual experience." },
      { question: "Do Core Web Vitals affect Google rankings?", answer: "Google's ranking systems use them as part of page experience, but relevance and helpful content matter more. Good scores do not guarantee a high position. They do give visitors a faster, more stable page." },
    ],
  },
  "design-systems-that-survive": {
    sections: [
      "## What should a design system include first?",
      "Start with the pieces that appear on almost every screen: colour, type and spacing tokens, buttons, form fields, messages and dialogs. These carry most of the interface and most of the accessibility risk. A small library that is complete and trusted is more useful than a large one with gaps.",
      "For each component, record its purpose, its states, its keyboard behaviour, its content limits and an example of when not to use it. That last item prevents more misuse than any other line on the page.",
      "## Who should own the design system?",
      "It needs a named owner from both design and engineering, with time set aside for the work. Without that, fixes wait behind product deadlines and teams begin making local copies.",
      "Ownership does not mean building everything centrally. Product teams should be able to propose a change, see how it will be judged and receive an answer quickly. If contributing is slow, teams will work around the system.",
      "## How do you change a component without breaking products?",
      "Treat the library like any other dependency. Version it, describe each change in a changelog and separate visual changes from behavioural ones. Mark an old component as deprecated, name its replacement and give teams a period to move before removing it.",
      "Automated checks help here. Visual comparison catches unexpected styling changes, and interaction tests confirm that focus and keyboard behaviour still work after an update.",
    ],
    faqs: [
      { question: "What is a design system?", answer: "A design system is a shared set of design tokens, reusable interface components and usage guidance. Designers and engineers use the same definitions, so products stay consistent and accessible as they change." },
      { question: "What is the difference between a design system and a component library?", answer: "A component library is the reusable code. A design system also includes the design tokens, the guidance on when to use each component, the accessibility requirements and the process for changing them." },
      { question: "When does a company need a design system?", answer: "It becomes worthwhile when several teams or products build similar interfaces and the same problems are being solved repeatedly. A single small product can often start with shared tokens and a few well-built components." },
    ],
  },
  "modernising-legacy-without-a-rewrite": {
    sections: [
      "## How do you choose what to replace first?",
      "Look for a capability with a clear boundary, a real problem and a result you can check. Reading order status or generating a report is easier to separate than pricing or stock allocation, which tend to touch everything.",
      "Avoid starting with the most critical part of the system. The first replacement teaches the team how to route traffic, compare results and roll back. Learn that where a mistake is recoverable.",
      "## What should you learn from the old system before changing it?",
      "Legacy systems contain decisions that were never written down. An odd rule may handle a tax exception or a long-standing customer agreement. Before replacing a function, record its real inputs and outputs and ask the people who use it what happens in unusual cases.",
      "Tests that describe the current behaviour are valuable here, even when that behaviour looks wrong. They let you separate a deliberate change from an accidental one.",
      "## When is a full rewrite justified?",
      "A complete replacement can be reasonable when the system is small, when its platform can no longer be run or secured, or when the business process itself is changing completely. Even then, plan how data will move, how both systems will be checked against each other and how you would return to the old one.",
      "If the main argument for a rewrite is that the code is unpleasant to work with, incremental change is usually the safer route.",
    ],
    faqs: [
      { question: "What is the strangler fig pattern?", answer: "It is a way to modernise software gradually. An interface is placed in front of the old system, individual functions are rebuilt behind it, and traffic moves across one function at a time until the old system can be retired." },
      { question: "Is it better to rewrite or modernise legacy software?", answer: "Incremental modernisation is usually lower risk because the business keeps running and each step can be reversed. A full rewrite suits small systems, unsupported platforms or a process that is changing completely." },
      { question: "How do you avoid data loss during modernisation?", answer: "Keep one system as the authority for each record, run trial migrations, reconcile counts and values against agreed rules, and rehearse the return to the old system before switching users." },
    ],
  },
  "cloud-cost-is-an-architecture-decision": {
    sections: [
      "## Where does unnecessary cloud spend usually hide?",
      "Common places include storage volumes left behind after a server is deleted, old snapshots, idle load balancers and databases sized for a peak that never arrived. Log retention is another: detailed logs kept indefinitely can cost more than the service that produced them.",
      "Review these on a schedule rather than once. New ones appear as teams experiment, so a monthly check with a named owner is more effective than an annual clean-up.",
      "## Should you use reserved capacity or autoscaling?",
      "They solve different problems. Committed-use discounts lower the price of a steady baseline that you are confident will continue. Autoscaling adjusts capacity to demand that rises and falls. Many workloads need both: a commitment for the predictable minimum, and scaling for the rest.",
      "Right-size before committing. A long commitment to oversized resources fixes the waste in place and makes it harder to correct.",
      "## How do design choices affect the bill?",
      "Services that exchange large amounts of data across zones or regions pay for each transfer. A chatty interface multiplies requests. A query without a suitable index forces a larger database. These costs come from the design, so no discount removes them.",
      "Include an estimated running cost when reviewing a significant design, along with the assumption that would change it most. That gives the team a number to check after release.",
    ],
    faqs: [
      { question: "How can a company reduce its cloud costs?", answer: "Tag resources by service and owner, remove what is unused, right-size using observed demand, schedule non-production environments and review data transfer. Consider committed-use discounts only after those steps." },
      { question: "What is FinOps?", answer: "FinOps is an operating practice in which engineering, finance and business teams share responsibility for cloud spending. It makes costs visible, assigns them to owners and uses that information in everyday technical decisions." },
      { question: "Why does a cloud bill keep increasing?", answer: "Bills often grow because unused resources accumulate, data and logs are never expired, capacity is sized for rare peaks and traffic between services rises. Clear ownership and regular review make each cause visible." },
    ],
  },
  "integration-failures-should-be-loud": {
    sections: [
      "## What should you agree before connecting two systems?",
      "Decide which system owns each record, what identifies it in both places, and what should happen when the two disagree. Agree how quickly a change must appear on the other side, because an hourly file and an immediate event are very different designs.",
      "Write down the failure cases as well. If the receiving system is unavailable for an hour, should messages wait, be rejected or alert someone? An integration that has no answer will choose one for you.",
      "## How do you find problems that produce no error?",
      "Some failures look like success. A feed can run every night and deliver nothing because a filter changed. Reconciliation catches this: compare counts and totals between systems on a schedule, and raise a visible exception when they differ.",
      "Also alert on silence. If orders normally arrive every few minutes and none have arrived for an hour, that absence is worth investigating even though no error was logged.",
      "## What belongs in an integration log?",
      "Record the operation identifier, the record affected, the time, the outcome and the reason for any failure. With that, a support person can answer what happened to one order without asking a developer to search through code.",
      "Leave out passwords, tokens and personal details that are not needed to trace the event. Logs are copied widely and kept for a long time.",
    ],
    faqs: [
      { question: "What is idempotency in an API?", answer: "An operation is idempotent when repeating the same request has the same effect as sending it once. It allows a system to retry safely after a timeout without creating duplicate orders, payments or records." },
      { question: "What is a dead-letter queue?", answer: "A dead-letter queue holds messages that could not be processed after the permitted retries. It keeps them for a person to review, correct and replay, so that failed work is not silently lost." },
      { question: "How many times should a failed integration retry?", answer: "Use a small, limited number of attempts with increasing delays, chosen to suit how quickly the business needs the result. Do not retry permanent errors such as invalid data; send them for review instead." },
    ],
  },
};
