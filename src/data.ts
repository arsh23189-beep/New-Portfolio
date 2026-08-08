export const trustItems = [
  { n: "01", label: "Technical Support" },
  { n: "02", label: "API Integration" },
  { n: "03", label: "AI Website Support" },
  { n: "04", label: "Client Service" },
  { n: "05", label: "Team Coordination" },
];

export const skillCategories = [
  {
    number: "01 / SUPPORT",
    title: "Technical Support",
    tags: ["IT Support", "Troubleshooting", "Software Issues", "Connectivity", "Client Support"],
  },
  {
    number: "02 / SYSTEMS",
    title: "Integration & AI",
    tags: ["API Integration", "AI Website Support", "Development Coordination", "Technical Documentation"],
  },
  {
    number: "03 / OPERATIONS",
    title: "Business Operations",
    tags: ["Tally", "MS Office", "Data Entry", "Office Management", "Digital Records"],
  },
  {
    number: "04 / PEOPLE",
    title: "Working Together",
    tags: ["Communication", "Team Collaboration", "Creative Thinking", "Adaptability", "Customer Service"],
  },
];

export const experiences = [
  {
    date: "Nov 2025 - Present",
    title: "IT Support / API Integration Executive",
    company: "MBG Card India Pvt. Ltd.",
    summary:
      "Supporting technical operations across client support, system troubleshooting, integration work, and AI-powered website features.",
    points: [
      "Provide technical support to clients and internal teams.",
      "Resolve software and connectivity issues.",
      "Work on API integration between internal systems and third-party services.",
      "Coordinate technical issues with development teams and document support workflows.",
    ],
  },
  {
    date: "Apr 2025 - Nov 2025",
    title: "Receptionist / Computer Operator",
    company: "Dr. Pauls Clinic, Jabalpur, India",
    summary: "Managed client-facing front-desk operations alongside reliable day-to-day digital administration.",
    points: [
      "Handled inquiries and maintained digital records.",
      "Used MS Office and Tally for daily operations.",
      "Prepared reports and supported administrative and sales/operations teams.",
    ],
  },
  {
    date: "May 2022 - Mar 2025",
    title: "Sales Assistant",
    company: "Brown & Black Store",
    summary: "Delivered customer service while supporting merchandising, inventory, and team sales activity.",
    points: [
      "Provided customer service and maintained product displays.",
      "Assisted with inventory management and pricing.",
      "Collaborated with team members to improve sales strategies.",
    ],
  },
];

export const education = [
  { mark: "MBA", title: "Master of Business Administration", school: "RDVV University" },
  { mark: "B.Com CA", title: "Bachelor of Commerce with Computer Application", school: "RDVV University" },
  {
    mark: "PDGCA",
    title: "Post Graduate Diploma in Computer Applications",
    school: "Makhanlal Chaturvedi University",
  },
  {
    mark: "HSC",
    title: "Higher Secondary Certificate in Commerce",
    school: "Choudhari's Mother Care Higher Secondary School",
  },
];

export const faqs = [
  {
    q: "What do you specialize in?",
    a: "IT support, API integration, technical troubleshooting, AI website support, and client-focused technical service.",
  },
  { q: "What is your current role?", a: "Mohammed is an IT Support / API Integration Executive at MBG Card India Pvt. Ltd." },
  {
    q: "Do you have experience with API integration?",
    a: "Yes. His current role includes connecting internal systems with third-party services to support smooth data flow.",
  },
  {
    q: "Do you have experience with AI-powered websites?",
    a: "Yes. Mohammed contributes to the development and maintenance of AI-powered website features in his current role.",
  },
  { q: "Where are you based?", a: "Jabalpur, Madhya Pradesh, India." },
];

export type CaseNote = {
  label: string;
  title: string;
  intro: string;
  context: string;
  contribution: string;
  approach: string;
  skills: string;
};

export const caseNotes: Record<string, CaseNote> = {
  integration: {
    label: "API Integration",
    title: "Connected internal and third-party systems.",
    intro: "A contribution area within Mohammed's current IT Support / API Integration Executive role.",
    context: "Internal systems need to exchange information with third-party services as part of day-to-day operations.",
    contribution:
      "Works on API integration between internal systems and third-party services, alongside technical support responsibilities.",
    approach:
      "Coordinates on technical issues with development teams and supports the troubleshooting needed around integrations.",
    skills: "API Integration, Technical Support, Troubleshooting, Team Collaboration",
  },
  ai: {
    label: "AI Website Support",
    title: "AI-powered website features.",
    intro: "A contribution area within Mohammed's current IT Support / API Integration Executive role.",
    context: "AI-powered website features require practical support through development and ongoing maintenance.",
    contribution: "Contributes to the development and maintenance of AI-powered website features.",
    approach: "Works with development teams when technical issues require coordination and support follow-through.",
    skills: "AI Website Support, Troubleshooting, Development Team Coordination",
  },
  support: {
    label: "Technical Support",
    title: "Client and internal issue resolution.",
    intro: "A contribution area informed by Mohammed's current technical support responsibilities.",
    context: "Clients and internal teams can encounter software and connectivity issues that disrupt routine work.",
    contribution:
      "Provides technical support to clients and internal teams, including resolving software and connectivity issues.",
    approach: "Uses troubleshooting and clear coordination with the relevant team to help move issues toward resolution.",
    skills: "IT Support, Troubleshooting, Client Support, Communication",
  },
  process: {
    label: "Process Documentation",
    title: "Support workflows made clearer.",
    intro: "A contribution area from Mohammed's current technical support role.",
    context: "Support work benefits from clear, shareable information about recurring processes and workflows.",
    contribution: "Documents processes and support workflows to improve team efficiency.",
    approach: "Brings technical details into a form that helps teams coordinate and follow the next step.",
    skills: "Technical Documentation, Digital Records, Team Collaboration, Communication",
  },
};

export type Project = {
  category: string;
  caseKey: string;
  tall?: boolean;
  image: string;
  alt: string;
  type: string;
  title: string;
  desc: string;
  meta: string[];
  delay?: string;
};

export const projects: Project[] = [
  {
    category: "integration",
    caseKey: "integration",
    tall: true,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=82",
    alt: "Network infrastructure representing system-to-system integration",
    type: "API Integration",
    title: "Connected internal and third-party systems.",
    desc: "Supporting API integration work that helps internal systems communicate with external services.",
    meta: ["API Integration", "Technical Support", "Team Coordination"],
  },
  {
    category: "ai",
    caseKey: "ai",
    delay: "reveal-delay-1",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1100&q=82",
    alt: "Abstract artificial intelligence interface representing AI website feature support",
    type: "AI Website Support",
    title: "AI-powered website features.",
    desc: "Contributing to the development and maintenance of AI-powered website capabilities.",
    meta: ["AI Website Support", "Maintenance"],
  },
  {
    category: "support",
    caseKey: "support",
    delay: "reveal-delay-2",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=82",
    alt: "Team discussion representing technical and client support coordination",
    type: "Technical Support",
    title: "Client and internal issue resolution.",
    desc: "Resolving software and connectivity issues while coordinating the right technical follow-up.",
    meta: ["Troubleshooting", "Client Support"],
  },
  {
    category: "process",
    caseKey: "process",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=82",
    alt: "Desk with planning documents representing process documentation",
    type: "Process Documentation",
    title: "Support workflows made clearer.",
    desc: "Documenting technical processes and support workflows to improve team efficiency.",
    meta: ["Documentation", "Workflow Support"],
  },
];

export const filters = [
  { key: "all", label: "All" },
  { key: "integration", label: "Integration" },
  { key: "ai", label: "AI Website" },
  { key: "support", label: "Support" },
  { key: "process", label: "Processes" },
];
