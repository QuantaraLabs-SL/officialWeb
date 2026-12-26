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
    relatedProject: "blux",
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
    relatedProject: "scms",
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
    relatedProject: "scms",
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
    relatedProject: "scms",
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

export type ServiceSlug = (typeof services)[number]["slug"];

export type IndustryProblem = {
  title: string;
  description: string;
  relatedServiceSlug: ServiceSlug;
};

export type IndustrySolution = {
  title: string;
  description: string;
  serviceSlug: ServiceSlug;
};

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
      {
        title: "Inventory tracking across branches",
        description:
          "Stock counts live in separate sheets or branch systems, so available quantity is hard to confirm before an order is promised.",
        relatedServiceSlug: "software-development",
      },
      {
        title: "Orders arriving through different channels",
        description:
          "Walk-in, phone, WhatsApp and wholesale orders are captured in different places, which makes fulfilment and follow-up inconsistent.",
        relatedServiceSlug: "business-optimization",
      },
      {
        title: "Disconnected sales and stock data",
        description:
          "A sale does not reliably update the stock record, so teams discover shortages only after a customer is waiting.",
        relatedServiceSlug: "ai-automation",
      },
      {
        title: "Time-consuming daily reporting",
        description:
          "Owners reconstruct sales, stock movement and outstanding orders at the end of the day instead of seeing them as work happens.",
        relatedServiceSlug: "ai-automation",
      },
    ] satisfies IndustryProblem[],
    solutions: [
      {
        title: "Order management",
        description:
          "Give every order a shared record, owner and status from intake through dispatch.",
        serviceSlug: "software-development",
      },
      {
        title: "Inventory visibility",
        description:
          "Keep item quantities, low-stock thresholds and branch availability in one operational view.",
        serviceSlug: "software-development",
      },
      {
        title: "POS and ERP integration",
        description:
          "Connect sales capture with stock and accounting records where existing tools can exchange validated updates.",
        serviceSlug: "ai-automation",
      },
      {
        title: "Field sales workflows",
        description:
          "Standardize how field teams record visits, orders and collections so the office is not reconstructing the day from messages.",
        serviceSlug: "business-optimization",
      },
    ] satisfies IndustrySolution[],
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
      {
        title: "Overlapping bookings",
        description:
          "Two customers can be promised the same specialist or time slot when appointments are kept in a diary, chat thread or memory.",
        relatedServiceSlug: "software-development",
      },
      {
        title: "Manual appointment scheduling",
        description:
          "Staff spend the day confirming times, moving bookings and rewriting the same customer details instead of delivering the service.",
        relatedServiceSlug: "business-optimization",
      },
      {
        title: "Missed customer follow-ups",
        description:
          "Reminders, unpaid visits and return appointments depend on someone remembering, so customers drop out of the schedule.",
        relatedServiceSlug: "ai-automation",
      },
      {
        title: "Unclear staff assignments",
        description:
          "It is difficult to see who is responsible for a booking, whether the work is in progress, and whether payment has been recorded.",
        relatedServiceSlug: "software-development",
      },
    ] satisfies IndustryProblem[],
    solutions: [
      {
        title: "Appointment management",
        description:
          "Capture bookings with service, time, customer and status so the day can be reviewed without reconstructing messages.",
        serviceSlug: "software-development",
      },
      {
        title: "Role-based staff tools",
        description:
          "Give owners, cashiers and specialists the views they need without exposing every operational control to every user.",
        serviceSlug: "software-development",
      },
      {
        title: "Customer records",
        description:
          "Keep contact details, visit history and notes with the booking instead of in separate chats or paper cards.",
        serviceSlug: "software-development",
      },
      {
        title: "Service tracking",
        description:
          "Make the path from enquiry to completed visit visible, including assignment, progress and payment status.",
        serviceSlug: "business-optimization",
      },
    ] satisfies IndustrySolution[],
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
      "For growing businesses that need inventory, sales, customer records, invoicing and operational visibility without relying on disconnected spreadsheets.",
    short:
      "Connect inventory, sales, customer records and invoicing for clearer day-to-day visibility.",
    problems: [
      {
        title: "Duplicate spreadsheet records",
        description:
          "The same customer, item or invoice is copied into several files, so nobody is sure which version is current.",
        relatedServiceSlug: "business-optimization",
      },
      {
        title: "Sales and stock kept apart",
        description:
          "A completed sale does not update inventory or customer history, so purchasing and follow-up happen from incomplete information.",
        relatedServiceSlug: "software-development",
      },
      {
        title: "Manual invoices and reports",
        description:
          "Invoices, daily income and outstanding work are assembled by hand, which delays decisions and hides missing records.",
        relatedServiceSlug: "ai-automation",
      },
      {
        title: "Limited operational visibility",
        description:
          "Owners cannot see stock, sales, customer activity and cash position together without asking several people for updates.",
        relatedServiceSlug: "software-development",
      },
    ] satisfies IndustryProblem[],
    solutions: [
      {
        title: "Internal operations portals",
        description:
          "Bring inventory, sales, customers and invoices into one application the team can use every day.",
        serviceSlug: "software-development",
      },
      {
        title: "Workflow automation",
        description:
          "Reduce re-entry between sales, stock and reporting once the underlying records are consistent.",
        serviceSlug: "ai-automation",
      },
      {
        title: "Business dashboards",
        description:
          "Show daily income, low stock and outstanding work so owners can review operations without compiling a separate report.",
        serviceSlug: "software-development",
      },
      {
        title: "System integrations",
        description:
          "Connect existing accounting, messaging or point-of-sale tools where those systems can exchange reliable data.",
        serviceSlug: "ai-automation",
      },
    ] satisfies IndustrySolution[],
    project: "scms",
  },
] as const;

export const projects = [
  {
    slug: "scms",
    title: "Service Center Management System",
    subtitle: "Service operations",
    status: "Independent software project",
    description:
      "An independent software project that brings point-of-sale, inventory, invoices, customer records and daily income into one service-center application.",
    problem:
      "A service workshop needs to coordinate sales, stock, job activity and customer records without relying on separate spreadsheets.",
    features: [
      "Point-of-sale and invoicing",
      "Inventory with low-stock visibility",
      "Customer records",
      "Daily income and finance views",
    ],
    visual: "scms",
    type: "Business software",
    image: "/images/work/scms.png",
    imageAlt:
      "SCMS inventory screen showing stock items, quantities and low-stock status",
    classification:
      "Independent software project. Not presented as a verified commercial client deployment.",
  },
  {
    slug: "blux",
    title: "B’LUX Salon Booking System",
    subtitle: "Appointment & staff scheduling",
    status: "Demonstration",
    description:
      "A booking-system demonstration for a unisex salon, exploring customer booking, staff assignments, payment status and role-based access.",
    problem:
      "Appointment-heavy businesses need a clear view of customer bookings, assigned staff and whether a visit is confirmed or paid.",
    features: [
      "Customer booking flow",
      "Staff-assigned appointments",
      "Owner and cashier views",
      "Role-based access",
    ],
    visual: "booking",
    type: "Mobile & admin demo",
    image: "/images/work/blux.png",
    imageAlt:
      "B’LUX salon owner appointments screen with bookings, assigned staff and payment status",
    classification:
      "Demonstration project. The screenshot is from the owner appointments demo, not a live client production claim.",
  },
  {
    slug: "mento",
    title: "Mento",
    subtitle: "Academic tutoring and learning support",
    status: "Quantara venture",
    description:
      "A live education-support platform for Sri Lankan students studying in Australia, with a public tutoring website, personal consultation and supporting enquiry administration.",
    problem:
      "Students need a clear way to understand tutoring support, academic-integrity boundaries and the next step, while the team needs a structured way to follow up each enquiry.",
    features: [
      "Public tutoring and service information",
      "Student enquiry form",
      "Personal consultation before any arrangement",
      "Staff administration for enquiry follow-up",
    ],
    visual: "mento",
    type: "Education-support platform",
    url: "https://mento.quantaralabs.live/",
    image: "/images/work/mento.png",
    imageAlt:
      "Mento academic tutoring homepage for Sri Lankan students studying in Australia",
    classification:
      "Quantara Labs venture with a live public website. Tutors teach concepts and skills; students remain the authors of assessed work.",
    caseStudy: {
      overview:
        "Mento is a Quantara Labs venture. The public website presents academic tutoring and learning support for Sri Lankan students studying in Australia. Visitors can review services, academic-integrity guidance and pricing communication, then send an enquiry. Tutoring is arranged with the team. The website does not take payment.",
      audience:
        "Sri Lankan students studying in Australia who want subject tutoring, concept explanations, referencing guidance and academic-skills development. Explanations may be offered in Sinhala or English, subject to tutor availability.",
      problem:
        "The service needs a public presence that explains what Mento offers, who it is for, and how a student starts a conversation. Enquiries also need a reliable internal path so the team can consult, recommend and follow up without losing the original request.",
      solution:
        "The primary product is the public tutoring website and consultation-led enquiry journey. Students explore the offer, submit a short enquiry and speak with the team before any tutor recommendation or quotation. There is no tutor marketplace, automated matching or online checkout.",
      enquiry: [
        "A student reads the service, learning approach and academic-integrity boundaries on the public website.",
        "The student sends an enquiry describing the subject, learning goal and preferred language. The live form asks visitors not to send assessment files, passwords or identity documents.",
        "A person on the Mento team reads the message and arranges a personal consultation.",
        "If the service is suitable, the team recommends a tutor and the type of support, then sends a quotation. Session times and further arrangements are agreed personally.",
      ],
      administration: [
        "Accepted enquiries are handled as staff records behind an authenticated administration path.",
        "Staff can review enquiries, update status, keep notes and follow up. Source inspection of the Mento project also shows search, filters, assignment, follow-up dates and CSV export for signed-in staff.",
        "Administrative tools support the tutoring service. They are not the public product students use.",
      ],
      technology: [
        "Public website: Next.js and React.",
        "Enquiry handling: browser and server-side validation before an enquiry is accepted.",
        "Data and staff access: Supabase, with a separate authenticated admin path.",
        "Hosting: Vercel on the custom domain mento.quantaralabs.live.",
      ],
      integrity:
        "Mento is a tutoring and learning-support service. Tutors teach concepts, methods and academic skills. Students write and submit their own assessed work. The platform does not complete coursework, assignments or examinations on a student’s behalf.",
    },
  },
  {
    slug: "weddings",
    title: "Digital Wedding Invitations",
    subtitle: "Digital invitation",
    status: "Quantara project",
    description:
      "A live digital wedding invitation for Thathsarani and Dineth, presenting the couple, date, venue and location in a shareable web experience.",
    problem:
      "The couple needed a convenient way to share invitation details with guests through a dedicated web page.",
    features: [
      "Couple names and wedding date",
      "Venue and location details",
      "Opened invitation presentation",
      "Shareable live website",
    ],
    visual: "wedding",
    type: "Digital experience",
    url: "https://weddings.quantaralabs.live/",
    image: "/images/work/weddings.png",
    imageAlt: "Digital wedding invitation for Thathsarani and Dineth",
    classification:
      "Live Quantara project for a specific wedding invitation. No guest numbers or response rates are claimed.",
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

export function serviceBySlug(slug: ServiceSlug) {
  return services.find((service) => service.slug === slug)!;
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
