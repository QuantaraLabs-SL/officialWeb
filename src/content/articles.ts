export const articles = [
  {
    slug: "managing-orders-beyond-whatsapp",
    title: "Managing customer orders beyond WhatsApp and spreadsheets",
    category: "Business operations",
    summary:
      "How to introduce a shared order intake without disrupting the tools your customers already use.",
    sections: [
      [
        "Where chat-based ordering starts to fail",
        "A chat thread can work when one person handles a small number of orders. As more people become involved, locating the latest information, assigning responsibility and tracking status become harder.",
      ],
      [
        "Create a shared operational record",
        "Define the information every order needs: customer, items, quantity, status and owner. Capture it consistently. The record can begin in a structured shared tool before you invest in new software.",
      ],
      [
        "Connect systems only when the workflow is stable",
        "Automate validated updates where existing tools support integration. Keep a visible exception queue for missing or conflicting information, and give it an owner.",
      ],
    ],
  },
  {
    slug: "why-mid-market-erp-migrations-fail",
    title: "What to check before migrating business systems",
    category: "Technology strategy",
    summary:
      "Plan a migration around the work your teams need to do, not just the features of the new system.",
    sections: [
      [
        "Understand the current process",
        "Map how information moves between orders, stock, accounting and reporting. Speak with the people who maintain those records.",
      ],
      [
        "Check data and integrations",
        "Identify duplicate records, inconsistent fields and external dependencies. Test representative data and workflows before switching systems.",
      ],
      [
        "Start with a controlled rollout",
        "Agree success criteria, training and a fallback plan. Introduce the system gradually where feasible, then learn from real daily use.",
      ],
    ],
  },
  {
    slug: "eliminating-the-40-hour-spreadsheet-tax",
    title: "Reducing repetitive spreadsheet work",
    category: "Process automation",
    summary:
      "Find repetitive re-entry and reporting tasks that may be worth simplifying or automating.",
    sections: [
      [
        "Observe the repeated work",
        "List the sheets, reports and handovers your team touches daily. Record where the same information is entered multiple times.",
      ],
      [
        "Standardize before automating",
        "Agree field definitions, source records and ownership. An automated process saves little if it simply copies inconsistent data.",
      ],
      [
        "Prioritize by impact and complexity",
        "Start with a contained workflow and compare manual effort before and after. Treat time saved as something to measure, not a promise.",
      ],
    ],
  },
  {
    slug: "designing-resilient-kyc-wealth-portals",
    title: "Designing reliable customer onboarding portals",
    category: "Custom software",
    summary:
      "A practical overview of document intake, access and status visibility.",
    sections: [
      [
        "Clarify the onboarding journey",
        "Identify the information required at each stage and avoid asking customers to submit the same detail repeatedly.",
      ],
      [
        "Control access and validation",
        "Use role-based access, clear field validation and appropriate handling of sensitive records. Discuss legal and compliance requirements with qualified specialists.",
      ],
      [
        "Make exceptions visible",
        "Design for incomplete submissions, review and status updates rather than assuming every request follows a perfect path.",
      ],
    ],
  },
  {
    slug: "the-multi-agent-triage-pipeline",
    title: "When automation can help customer support triage",
    category: "Process automation",
    summary:
      "How to route everyday enquiries while keeping people in control of exceptions.",
    sections: [
      [
        "Categorize incoming requests",
        "Start with a manageable set of categories and identify which questions need human judgment.",
      ],
      [
        "Use the simplest reliable rules",
        "Deterministic rules often work well for clear categories. AI may help interpret unstructured messages when evaluated against examples.",
      ],
      [
        "Keep human review available",
        "Flag uncertain classifications and avoid automatic high-impact decisions. Measure routing quality and review errors.",
      ],
    ],
  },
  {
    slug: "pragmatic-architecture-build-vs-buy",
    title: "When to build custom software versus integrate existing tools",
    category: "Technology strategy",
    summary: "A decision framework for choosing a practical way forward.",
    sections: [
      [
        "Start with the business requirement",
        "Describe the work that needs to improve, what tools already do well and what is missing.",
      ],
      [
        "Evaluate integration and configuration",
        "Check whether an existing system can support the process with simpler changes. Consider access, reliability and maintenance.",
      ],
      [
        "Build where the gap warrants it",
        "Custom software can help when the workflow requires unique logic or interfaces. Agree scope, ongoing ownership and support before committing.",
      ],
    ],
  },
  {
    slug: "real-time-omnichannel-inventory-syncing",
    title: "Connecting inventory and sales systems",
    category: "Business operations",
    summary:
      "How to design a more consistent view of sales and available stock.",
    sections: [
      [
        "Agree the source of truth",
        "Define which system owns product, stock and sales records. Establish clear rules for updates and reconciliation.",
      ],
      [
        "Plan for failure and delay",
        "Integrations can lose connectivity. Design retry rules, visible exceptions and reconciliation so discrepancies are not hidden.",
      ],
      [
        "Verify before expanding",
        "Test representative items, cancellations and stock movements with users before adding more stores or channels.",
      ],
    ],
  },
  {
    slug: "silent-coordination-friction-gross-margin",
    title: "Understanding the cost of disconnected workflows",
    category: "Business operations",
    summary:
      "Identify manual handovers, duplication and unclear ownership that may slow a growing team.",
    sections: [
      [
        "Measure the process",
        "Choose a recurring workflow and observe the time and handovers involved. Note waiting, rework and missing information.",
      ],
      [
        "Document ownership",
        "Assign responsibility for each stage and define what complete information looks like.",
      ],
      [
        "Prioritize improvements",
        "Compare a simpler process with the current routine. Use measurable changes in effort and errors to guide the next investment.",
      ],
    ],
  },
] as const;
