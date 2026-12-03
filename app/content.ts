// All site copy lives here. Edit this file to update the portfolio.
// Empty strings / empty arrays hide the related UI automatically.

export const profile = {
  name: "Chanwit Phonhong",
  role: "Full Stack Developer",
  stack: ".NET / Next.js",
  tagline:
    "10+ years building web and enterprise applications across banking, insurance, telecom and retail POS.",
  summary:
    "Full Stack Developer with 10+ years of experience building web and enterprise applications with .NET (C#), Vue.js and Next.js / NestJS, including banking (ISO 20022) and POS systems. Strong in front-end performance optimization, converting stored procedures into APIs, and automated and performance testing with JMeter. Analytical problem solver with experience leading a project team and delivering to requirements.",
  email: "phonhong.ch@gmail.com",
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-username"
  resumeUrl: "/Chanwit_Phonhong_Resume.pdf",
  photo: "/profile.webp", // set to "" to hide the portrait
};

export const stats = [
  { value: "10+", label: "Years in software" },
  { value: "10", label: "Projects delivered" },
  { value: "4", label: "Sectors", detail: "Banking · Insurance · Telecom · Retail" },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "Vue.js", "TypeScript", "JavaScript", "HTML"],
  },
  {
    title: "Backend",
    items: ["C#", ".NET", "Node.js", "NestJS", "VB"],
  },
  {
    title: "Database",
    items: ["Microsoft SQL Server", "Oracle SQL Developer", "SQL", "Stored procedures"],
  },
  {
    title: "Quality & Practice",
    items: ["Apache JMeter", "Performance testing", "Source control", "Change management"],
  },
];

export type CaseStudy = {
  title: string;
  context: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: "MST-CS POS New Gen",
    context: "Aureus · onsite Counter Service · 2024 – 2026",
    role: "Full Stack Developer",
    summary:
      "A new-generation point-of-sale web application used at service counters, where speed and stability matter every minute of the day.",
    highlights: [
      "Cut page load time with lazy loading and code splitting.",
      "Refactored existing features for scalability and maintainability.",
      "Resolved front-end defects and delivered fixes aligned with System Analyst requirements.",
      "Supported users on-site and resolved usage issues.",
    ],
    tags: ["Next.js", "TypeScript", "Performance", "POS"],
  },
  {
    title: "ISO 20022 Financial Messaging",
    context: "Aureus · onsite, banking client · 2023 – 2024",
    role: "Senior .NET Programmer",
    summary:
      "Web application work for a banking project built around the ISO 20022 financial-messaging standard.",
    highlights: [
      "Analysed business requirements and translated them into system solutions.",
      "Built Vue.js features with modern UI components, focused on performance and accessibility.",
      "Investigated and fixed application issues in line with SA requirements.",
    ],
    tags: ["Vue.js", ".NET", "ISO 20022", "Banking"],
  },
  {
    title: "Credit Risk (Smile Trade)",
    context: "Extend IT Resource · onsite PTT Digital Solutions · 2019 – 2023",
    role: "Programmer",
    summary:
      "Converted stored procedures into C# APIs for a maintainable service layer, verified data accuracy and consistent behavior, and tested the application under load.",
    highlights: [
      "Converted stored procedures into C# APIs.",
      "Verified stored procedures to confirm consistent behavior after conversion.",
      "Automated tests and ran performance tests with Apache JMeter.",
    ],
    tags: ["C#", "SQL Server", "API", "JMeter"],
  },
  {
    title: "Citrix Workspace Migration",
    context: "AEVER · onsite AIG Insurance (Thailand) · 2014 – 2015",
    role: "Programmer · Head of Project",
    summary:
      "Led the upgrade of legacy Microsoft Access 97 applications to Windows applications on the Citrix platform.",
    highlights: [
      "Planned timelines and assigned tasks across the programmers.",
      "Reported progress and performance to the PM.",
      "Upgraded Access 97 applications to C# and VB Windows applications, and tested authorization and distribution-report applications against requirements.",
    ],
    tags: ["C#", "VB", "Project leadership", "Migration"],
  },
];

// Personal / open-source projects. Add entries when you publish them,
// e.g. { title, description, tags: [], repo: "https://github.com/...", demo: "https://..." }.
export type DemoProject = {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
};
export const demoProjects: DemoProject[] = [];

export type Job = {
  title: string;
  company: string;
  period: string;
  projects: string;
  points: string[];
};

export const experience: Job[] = [
  {
    title: "Full Stack Developer",
    company: "Aureus Company Limited",
    period: "11/2024 – 04/2026",
    projects: "MST-CS POS New Gen (onsite Counter Service)",
    points: [
      "Built and maintained Next.js web application features for a new-generation POS system.",
      "Applied lazy loading and code splitting to cut page load time.",
      "Refactored features for scalability and maintainability.",
      "Diagnosed application issues, resolved front-end defects and delivered fixes aligned with SA requirements.",
      "Supported users on-site and resolved usage issues.",
    ],
  },
  {
    title: "Senior .Net Programmer",
    company: "Aureus Company Limited",
    period: "03/2023 – 10/2024",
    projects: "ISO 20022 (onsite, banking client)",
    points: [
      "Translated business requirements into system solutions.",
      "Developed Vue.js features with modern, accessible UI components.",
      "Fixed application issues in line with SA requirements and supported users.",
    ],
  },
  {
    title: "Programmer",
    company: "Extend IT Resource Co., Ltd. (onsite PTT Digital Solutions)",
    period: "03/2019 – 02/2023",
    projects: "Credit Risk (Smile Trade) · E-Ticket",
    points: [
      "Converted stored procedures into C# APIs and verified their behavior.",
      "Automated and performance-tested applications with Apache JMeter.",
      "Built the e-ticket queue-saving function and an e-mail notification feature with configurable workflow.",
      "Supported production issues and data-loading enhancements, and adjusted GUI pages to match requirements.",
    ],
  },
  {
    title: "Programmer",
    company: "Fovea Tech Co., Ltd (onsite Advanced Info Service)",
    period: "07/2016 – 03/2019",
    projects:
      "Complaint Management System · Competency Base Pay (CBP) · Knowledge Base for CP Service Information · Insightsurvey",
    points: [
      "Delivered four business applications from requirements through implementation.",
      "Built survey web pages and reports; fixed bugs and supported users.",
    ],
  },
  {
    title: "Programmer",
    company: "AEVER Co., Ltd. (onsite AIG Insurance (Thailand))",
    period: "07/2014 – 12/2015",
    projects: "Citrix Workspace · Application Authorization Citrix and OIC Distribution Report",
    points: [
      "Led the Citrix application project and reported progress to the PM.",
      "Upgraded legacy Microsoft Access 97 applications to C# and VB Windows applications.",
      "Designed, developed and tested authorization and distribution-report applications against requirements.",
    ],
  },
];

export const education = {
  degree: "Bachelor's Degree, Computer Engineering",
  school: "Suranaree University of Technology",
};
