export const site = {
  name: "Quantara Labs",
  url: "https://www.quantaralabs.live",
  email: "quantaralabssl@gmail.com",
  whatsapp: "https://wa.me/94742198574",
  description:
    "Business automation, connected systems and custom software built around the way you work. Based in Sri Lanka, serving local and international businesses.",
};

export const services = [
  {
    slug: "business-optimization",
    name: "Business optimization",
    label: "Process",
    headline: "Simplify how work moves before you buy new software.",
    description:
      "We audit your daily operations, remove redundant steps and unclear handoffs, and design a clean workflow your team can follow.",
    short:
      "Map how orders, approvals and information move across your team, eliminating duplicate steps before introducing software.",
    deliverables: [
      "Workflow mapping",
      "Process simplification",
      "Prioritized recommendations",
    ],
    problems: [
      [
        "Every staff member does it differently",
        "Inconsistent results and unclear handovers.",
      ],
      [
        "Founders get stuck approving routine work",
        "Small decisions become bottlenecks.",
      ],
      [
        "Information lives in separate files",
        "Teams spend time reconciling duplicates.",
      ],
    ],
    before: [
      "Enquiry arrives",
      "Re-enter details",
      "Ask for approval",
      "Manually update records",
    ],
    after: [
      "Structured intake",
      "Validate information",
      "Route approval",
      "Update shared record",
    ],
    faq: [
      [
        "Do we have to build software?",
        "No. Sometimes process changes or better use of your existing tools are enough.",
      ],
      [
        "What do we receive?",
        "The scope may include a workflow map, bottleneck findings and prioritized recommendations.",
      ],
    ],
  },
  {
    slug: "ai-automation",
    name: "Workflow automation and AI",
    label: "Automation",
    headline:
      "Connect your tools and automate repetitive work—with human control.",
    description:
      "We connect messaging, spreadsheets, accounting and CRM systems so routine updates can happen automatically, while exceptions remain visible to your team.",
    short:
      "Connect existing systems so routine updates, document handling and notifications can run with less manual re-entry.",
    deliverables: [
      "System integrations",
      "Automated reporting",
      "Human-reviewed automation",
    ],
    problems: [
      ["Manual data entry", "Staff copy the same information between tools."],
      ["Missed follow-ups", "Tasks depend on individual reminders."],
      ["Unclear exceptions", "Failures can go unnoticed."],
    ],
    before: [
      "Invoice arrives",
      "Extract fields manually",
      "Check details",
      "Enter in accounting",
    ],
    after: [
      "Capture invoice",
      "Validate extracted data",
      "Human review",
      "Sync approved records",
    ],
    faq: [
      [
        "Does every workflow need AI?",
        "No. Deterministic rules and integrations are often more reliable.",
      ],
      [
        "Can we keep our existing tools?",
        "Yes, where their APIs, permissions and capabilities support the workflow.",
      ],
    ],
  },
  {
    slug: "software-development",
    name: "Custom software development",
    label: "Engineering",
    headline:
      "Software shaped around your business—not someone else's template.",
    description:
      "Focused internal portals, operations consoles and client-facing applications built around the requirements that matter to your business.",
    short:
      "Build the system that off-the-shelf software cannot provide—from internal tools to customer-facing platforms.",
    deliverables: [
      "Web and mobile applications",
      "Custom business systems",
      "Software documentation",
    ],
    problems: [
      [
        "Outgrowing spreadsheets",
        "Data and permissions become difficult to manage.",
      ],
      [
        "Rigid SaaS platforms",
        "Your staff adapt to software instead of the other way around.",
      ],
      ["Disconnected teams", "No shared view of operational activity."],
    ],
    before: [
      "Separate tools",
      "Duplicate records",
      "Manual handoffs",
      "Fragmented visibility",
    ],
    after: [
      "Shared application",
      "Validated records",
      "Role-based workflow",
      "Operational dashboard",
    ],
    faq: [
      [
        "Can we start small?",
        "Yes. We can scope a focused pilot or minimum viable system before expanding.",
      ],
      [
        "Who maintains the software?",
        "Support and ownership are agreed as part of the project scope.",
      ],
    ],
  },
  {
    slug: "it-support",
    name: "Technology support",
    label: "Continuity",
    headline: "Dependable care for the systems your business runs on.",
    description:
      "Ongoing software maintenance, monitoring, documentation and improvements as your operations evolve.",
    short:
      "Keep existing systems useful with ongoing maintenance, onboarding and iterative improvements.",
    deliverables: [
      "Maintenance and updates",
      "Monitoring and troubleshooting",
      "Continuous improvements",
    ],
    problems: [
      [
        "Silent failures",
        "Errors are difficult to identify before staff notice.",
      ],
      ["Abandoned tools", "Systems become harder to maintain over time."],
      ["Changing requirements", "Software no longer reflects daily work."],
    ],
    before: [
      "Unnoticed issue",
      "Staff report problem",
      "Manual investigation",
      "Ad hoc fix",
    ],
    after: ["Monitor health", "Triage issues", "Review fix", "Document change"],
    faq: [
      [
        "Do you support existing systems?",
        "We can assess existing systems and agree a support scope.",
      ],
      [
        "Is ongoing support available?",
        "Yes, subject to an agreed service arrangement and system access.",
      ],
    ],
  },
] as const;

export const industries = [
  {
    slug: "retail-distribution",
    name: "Retail and distribution",
    headline: "Make stock, orders and daily sales easier to see.",
    image: "/images/editorial/retail.webp",
    alt: "Retail warehouse team reviewing inventory",
    label: "Stock · Orders · Dispatch",
    description:
      "For retailers, wholesale distributors and operations teams managing stock, field sales and multi-channel orders.",
    short:
      "Bring together stock, wholesale orders, field sales and delivery reconciliation.",
    problems: [
      "Inventory tracking across branches",
      "Orders arriving through different channels",
      "Disconnected sales and stock data",
      "Time-consuming daily reporting",
    ],
    solutions: [
      "Order management",
      "Inventory visibility",
      "POS and ERP integration",
      "Field sales workflows",
    ],
    project: "scms",
  },
  {
    slug: "service-businesses",
    name: "Service-based businesses",
    headline:
      "Keep bookings, staff schedules and customer follow-ups in one place.",
    image: "/images/editorial/services.webp",
    alt: "Service business reception and customer booking",
    label: "Bookings · Jobs · Billing",
    description:
      "For salons, workshops and service teams that need better appointment management, staff coordination and customer records.",
    short:
      "Coordinate appointments, client enquiries, staff assignments and daily service operations.",
    problems: [
      "Overlapping bookings",
      "Manual appointment scheduling",
      "Missed customer follow-ups",
      "Unclear staff assignments",
    ],
    solutions: [
      "Appointment management",
      "Role-based staff tools",
      "Customer records",
      "Service tracking",
    ],
    project: "blux",
  },
  {
    slug: "sme",
    name: "Growing SMEs",
    headline:
      "Replace fragile spreadsheets with systems built for how your team works.",
    image: "/images/editorial/sme.webp",
    alt: "Small business owners working together at a laptop",
    label: "Visibility · Automation · Scale",
    description:
      "For growing businesses that have outgrown manual spreadsheets, email approvals and disconnected applications.",
    short:
      "Connect finance, sales and operations for clearer day-to-day visibility.",
    problems: [
      "Duplicate spreadsheet records",
      "Repetitive approval processes",
      "Manual reports",
      "Limited operational visibility",
    ],
    solutions: [
      "Internal portals",
      "Workflow automation",
      "Business dashboards",
      "System integrations",
    ],
    project: "mento",
  },
] as const;

export const projects = [
  {
    slug: "scms",
    title: "Service Center Management System",
    subtitle: "Service operations",
    status: "Independent software project",
    description:
      "A service center management system bringing point-of-sale, inventory, invoices, customer records and daily income into one application.",
    problem:
      "A service business needs to coordinate sales, inventory and customer activity without relying on separate spreadsheets.",
    features: [
      "Point-of-sale and invoicing",
      "Inventory management",
      "Daily income",
      "CRM leads and reminders",
    ],
    visual: "scms",
    type: "Business software",
  },
  {
    slug: "blux",
    title: "B’LUX Salon Booking System",
    subtitle: "Appointment & staff scheduling",
    status: "Demonstration",
    description:
      "A booking system demonstration for a unisex salon, exploring customer booking, staff assignments and role-based access.",
    problem:
      "Appointment-heavy businesses need a clear view of customer bookings and staff schedules.",
    features: [
      "Customer booking flow",
      "Staff-assigned bookings",
      "Owner and cashier views",
      "Role-based access",
    ],
    visual: "booking",
    type: "Mobile & admin demo",
  },
  {
    slug: "mento",
    title: "Mento",
    subtitle: "Enquiry pipeline & follow-up",
    status: "Quantara venture",
    description:
      "A lead-generation platform with an administrative workspace for reviewing enquiries, tracking status and maintaining notes.",
    problem:
      "A service business needs to collect enquiries and keep track of the conversations that follow.",
    features: [
      "Public enquiry capture",
      "Admin dashboard",
      "Lead filters and status history",
      "Notes and CSV export",
    ],
    visual: "mento",
    type: "Web platform",
    url: "https://mento.quantaralabs.live/",
  },
  {
    slug: "weddings",
    title: "Digital Wedding Invitations",
    subtitle: "Digital invitation & RSVP",
    status: "Quantara project",
    description:
      "A digital wedding invitation experience with an RSVP workflow, allowing guests to access event details and respond.",
    problem:
      "Event organizers need a convenient way to share invitation details and collect responses.",
    features: [
      "Responsive event details",
      "Digital invitation",
      "RSVP workflow",
      "Personalized design",
    ],
    visual: "wedding",
    type: "Digital experience",
    url: "https://weddings.quantaralabs.live/",
  },
] as const;

export const team = [
  {
    name: "Duranka Thilakrathna",
    role: "Co-founder & CEO",
    image: "/images/editorial/duranka.webp",
    description: "Technology and business direction.",
  },
  {
    name: "Pasindu Boyagoda",
    role: "Co-founder & CFO",
    image: "/images/editorial/pasindu.webp",
    description: "Finance and operational planning.",
  },
  {
    name: "Janith Wijesekara",
    role: "Co-founder & CMO",
    image: "/images/editorial/janith.webp",
    description: "Growth, marketing and Quantara Social.",
  },
  {
    name: "Dinuka Prathiraja",
    role: "CTO",
    image: "/images/editorial/dinuka.webp",
    description: "Technical architecture and engineering.",
  },
] as const;

export const stages = [
  {
    name: "Understand",
    text: "Map existing workflows, tools and pain points.",
    output: "Workflow map and priorities",
  },
  {
    name: "Optimize",
    text: "Remove redundant steps and clarify handoffs.",
    output: "Improved workflow design",
  },
  {
    name: "Automate",
    text: "Connect existing tools where it makes sense.",
    output: "Tested automation",
  },
  {
    name: "Build",
    text: "Develop custom software where gaps remain.",
    output: "Working software and documentation",
  },
  {
    name: "Improve",
    text: "Review adoption, learn and refine.",
    output: "Improvement roadmap",
  },
] as const;

export const commonFaq = [
  [
    "How does a discovery call work?",
    "We start with a free introductory conversation about your current workflows and goals, then discuss whether a deeper diagnostic or a project makes sense.",
  ],
  [
    "Do you only work with Sri Lankan businesses?",
    "No. Quantara Labs is based in Sri Lanka and welcomes enquiries from international businesses.",
  ],
  [
    "Do we have to replace existing tools?",
    "Not necessarily. We assess the tools you already use and recommend integration or replacement based on the problem.",
  ],
  [
    "How are projects scoped after the discovery call?",
    "We agree on the next step, expected deliverables and scope before implementation. A separately scoped Business Diagnostic can help where deeper investigation is needed.",
  ],
] as const;
