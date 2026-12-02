/** Visitor-facing profile details, taken from Syed's CV. */
export const profile = {
  name: "Syed Sameer Hussain",
  role: "Web Developer · Frontend · UI/UX",
  location: "Tbilisi, Georgia",
  github: "https://github.com/syedsameer1519",
  linkedin: "https://linkedin.com/in/syed-sameer-b9b25b187",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const hero = {
  eyebrow: "Portfolio",
  intro:
    "I build responsive websites and e-commerce stores, and turn Figma designs into production-ready interfaces.",
  facts: [
    { label: "Location", value: "Tbilisi, Georgia" },
    { label: "Focus", value: "Frontend · UI/UX" },
    { label: "Platforms", value: "React · Next.js · Shopify" },
  ],
};

export const about = {
  title: "Frontend, UI/UX, and web projects.",
  paragraphs: [
    "I turn ideas and Figma designs into responsive websites, with care for spacing, typography, and visual detail. My work spans frontend development, UI/UX, integrations, troubleshooting, and deployment.",
    "I’ve built messaging and career platforms, branded websites, and Shopify storefronts. I use AI tools such as ChatGPT and Midjourney to speed up ideation, coding, debugging, and content workflows while keeping quality in focus.",
  ],
  notes: [
    { label: "Strength", value: "Design to code" },
    { label: "Ownership", value: "Frontend through deployment" },
    { label: "Workflow", value: "Git/GitHub · AI-assisted tools" },
  ],
};

export const skillGroups = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Vite"],
  },
  {
    label: "Design",
    items: ["Figma", "UI/UX", "Responsive design", "Landing pages", "Web design"],
  },
  {
    label: "Backend",
    items: ["Node.js", "REST APIs", "Full-stack development"],
  },
  {
    label: "Platforms",
    items: ["Shopify", "WordPress"],
  },
  {
    label: "Workflow",
    items: ["Git", "GitHub", "VS Code", "AI-assisted development"],
  },
  {
    label: "Languages",
    items: ["English", "Urdu / Hindi", "Georgian (basic)"],
  },
];

export const projects = [
  {
    number: "01",
    title: "MAX Chat",
    kind: "React · Vite · GREEN-API · Telegram",
    summary:
      "Built a responsive messaging client for a frontend assignment. Implemented Telegram text-message sending, incoming-message polling, GREEN-API notification handling, separate incoming and outgoing messages, and deployment.",
    stack: ["React", "Vite", "GREEN-API", "Telegram"],
  },
  {
    number: "02",
    title: "Career Pilot",
    kind: "Next.js full-stack career platform",
    summary:
      "Built a career platform with resume-analysis and job-matching features, working across the interface, application logic, APIs, debugging, and development workflows.",
    stack: ["Next.js", "Resume analysis", "Job matching"],
  },
  {
    number: "03",
    title: "Megodoggy",
    kind: "Responsive website · Branding · Deployment",
    summary:
      "Designed and developed the website from scratch, including its visual identity, responsive pages, GitHub workflow, and deployment.",
    stack: ["Branding", "Responsive design", "GitHub", "Deployment"],
  },
  {
    number: "04",
    title: "Kibriya Grandeur",
    kind: "Shopify e-commerce",
    summary:
      "Built and customized an e-commerce storefront with responsive layouts, product presentation, and a user-focused shopping experience.",
    stack: ["Shopify", "Responsive design", "Product presentation"],
  },
  {
    number: "05",
    title: "Urbiqu",
    kind: "Shopify e-commerce",
    summary:
      "Developed and customized a Shopify storefront with a focus on clean design, responsive implementation, and e-commerce usability.",
    stack: ["Shopify", "Responsive design", "E-commerce"],
  },
];

type ResumeEntry = {
  dates?: string;
  title: string;
  subtitle?: string;
  summary?: string;
};

export const experience: ResumeEntry[] = [
  {
    title: "Shopify / Web Developer",
    subtitle: "Independent projects",
    summary:
      "Develop websites and e-commerce stores, customize responsive interfaces, implement design changes, troubleshoot issues, and manage projects through Git/GitHub and deployment.",
  },
  {
    dates: "1 year",
    title: "Salesperson",
    subtitle: "Refilltime",
    summary: "Customer communication, product presentation, and sales support.",
  },
];

export const education: ResumeEntry[] = [
  {
    title: "MBBS",
    subtitle: "European University · Tbilisi, Georgia",
  },
];

export const contact = {
  title: "Let’s build something useful.",
  body: "For frontend, UI/UX, or Shopify work, connect with me on GitHub or LinkedIn.",
};
