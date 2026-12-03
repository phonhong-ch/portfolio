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
  category: string;
  status: string;
  image: string;
  imageAlt: string;
  caption: string;
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[];
  highlights: string[];
  sections: { title: string; text: string }[];
};
export const demoProjects: DemoProject[] = [
  {
    title: "Dune Runner",
    category: "Game development",
    status: "In development · Windows PC",
    description: "A low-poly desert driving and survival game about delivering supplies across challenging routes. A personal project combining C# gameplay programming, vehicle systems, mission design and game UI.",
    image: "/projects/dune-runner.png",
    imageAlt: "Dune Runner concept artwork showing a red pickup truck crossing desert dunes",
    caption: "Project concept artwork — not an in-game screenshot.",
    gallery: [
      { src: "/projects/dune-runner-driving.png", alt: "Dune Runner pickup driving on a desert road with mission objective, fuel, heat and speed HUD", caption: "Driving & HUD — refugee supply mission", width: 1600, height: 900 },
      { src: "/projects/dune-runner-base.png", alt: "Dune Runner supply base with a warehouse, water tower and red pickup", caption: "Supply base — environment and level design", width: 1920, height: 1080 },
      { src: "/projects/dune-runner-water.png", alt: "Dune Runner water delivery with four barrels and an 800 kg cargo notification", caption: "Water delivery — cargo weight and mission feedback", width: 1600, height: 900 },
    ],
    tags: ["Unity 6", "C#", "URP", "UI Toolkit", "Input System", "AI-assisted development"],
    highlights: [
      "Vehicle handling, engine behavior, recovery, cockpit instruments and driving feedback.",
      "Supply-delivery missions, route design, cargo-related gameplay and mission progression.",
      "Persistent progress, configurable controls and a multilingual interface.",
    ],
    sections: [
      { title: "Driving & gameplay", text: "The Unity project contains truck-control, engine, impact, recovery, dust and audio systems, alongside delivery missions and different ground surfaces. These systems connect the driving experience with the mission objectives." },
      { title: "World & route tools", text: "Spline-based road tools support terrain and route construction. Mission 1 focuses on a refugee supply run; Mission 2 introduces water delivery and cargo weight. Further mission progression is documented as a development plan." },
      { title: "UI & accessibility", text: "UI Toolkit screens cover the main menu, missions, garage, settings and results. Keyboard and controller input are supported, with localization resources for Thai, English, Japanese and Korean." },
      { title: "Save reliability", text: "The C# save system writes to a temporary file before replacing the main save, keeps a backup and falls back when a save is damaged. Progress and credits are written together to keep a delivery result consistent." },
      { title: "Development approach & status", text: "An AI-assisted personal project combining game design, implementation, asset integration and iterative review. Windows builds and development test scenes exist. Steam is the intended release platform; this portfolio does not present the game as a published release or a browser demo." },
    ],
  },
  {
    title: "Lulunori World",
    category: "Content creation & production tools",
    status: "In production · Children's animation",
    description: "An AI-assisted children's animation project built around original characters and story-led learning. Alongside the content, the project includes local tools for planning episodes, organizing assets and reviewing individual scenes.",
    image: "/projects/lulunori-world.png",
    imageAlt: "Lulunori World character artwork with five colorful animal adventurers",
    caption: "Character artwork from the content project.",
    tags: ["Python", "HTML / JavaScript", "JSON", "ComfyUI", "FFmpeg", "AI-assisted production"],
    highlights: [
      "Episode planning from learning objective and script through storyboard, sound and quality review.",
      "A Scene Desk bringing scene prompts, dialogue, reference images and delivery status together.",
      "Versioned scene assets and video checks for duration, frame count and continuity.",
    ],
    sections: [
      { title: "Story & characters", text: "The production workspace organizes character references, environment references, scripts and storyboards for Lulunori World. Episode planning connects a learning objective with story, play and moments of audience participation." },
      { title: "Production workflow", text: "A Python command-line scaffold organizes 15 stages, from the initial idea to a YouTube delivery package. It checks project and episode structure; creative quality and publishing decisions remain separate review steps." },
      { title: "Scene Desk", text: "Python tooling assembles a local HTML review interface from JSON scene data. It brings prompts, English dialogue, motion reference images, clip links and per-scene status into one place to support revisions and handoff." },
      { title: "Media & quality checks", text: "The workflow includes AI-generated imagery and animation, voice references, local ComfyUI experiments and FFmpeg-based video processing. Delivery records track versions, duration, resolution and frame counts, with visual checks for character and shot continuity." },
      { title: "Creative role & status", text: "A personal content project combining creative direction, AI-assisted media production, workflow organization and review. Episode 1 has selected scene deliveries and ongoing revisions. Individual scene completion does not mean a full episode is published; a public channel link will be added when available." },
    ],
  },
];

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
