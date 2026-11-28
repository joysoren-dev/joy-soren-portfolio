import { GitBranch, Link2, Mail, MessageCircle, Hash } from "lucide-react";

export const personalInfo = {
  name: "Joy Soren",
  role: "Full-Stack Developer & Digital Marketer",
  tagline: "Building Web Apps That Convert & Rank",
  valueProposition:
    "Bridging scalable Next.js engineering with Digital Marketing, Technical SEO, and Conversion Rate Optimization (CRO).",
  bio: "Full-Stack Next.js Developer bridging robust full-stack engineering with Digital Marketing, Content Strategy, and Performance Growth.",
  location: "Rajshahi, Bangladesh",
  available: true,
  statusText: "Available for high-impact roles & builds",
  email: "joysoren4@gmail.com",
  whatsapp: "+8801850794723",
  whatsappLink: "https://wa.me/8801850794723",
  github: "https://github.com/joysoren-dev",
  linkedin: "https://www.linkedin.com/in/joy-soren/",
  discord: "joysoren_dev",
  discordLink: "https://discord.com/users/joysoren_dev",
};

export const socialLinks = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    display: personalInfo.email,
    Icon: Mail,
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: personalInfo.whatsappLink,
    display: personalInfo.whatsapp,
    Icon: MessageCircle,
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "github",
    label: "GitHub",
    href: personalInfo.github,
    display: "joysoren-dev",
    Icon: GitBranch,
    color: "from-zinc-500 to-zinc-700",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: personalInfo.linkedin,
    display: "joy-soren",
    Icon: Link2,
    color: "from-sky-500 to-blue-600",
  },
  {
    id: "discord",
    label: "Discord",
    href: personalInfo.discordLink,
    display: personalInfo.discord,
    Icon: Hash,
    color: "from-indigo-500 to-violet-600",
  },
];

export interface JourneyMilestone {
  year: string;
  role: string;
  organization: string;
  description: string;
  category: "engineering" | "growth" | "operations";
  skillsLearned: string[];
  metrics?: string;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: "2026",
    role: "Full-Stack Engineering & AI Systems",
    organization: "Bootcamp & Advanced Project Labs",
    description:
      "Deep dive into production-grade Next.js App Router, TypeScript, Better Auth, MongoDB, and AI-accelerated dev workflows. Built real-time commodity indices, online libraries, mentoring platforms, and scalable health analytics apps.",
    category: "engineering",
    skillsLearned: [
      "Next.js App Router",
      "Better Auth",
      "MongoDB & Mongoose",
      "Tailwind CSS v4",
      "REST Architecture",
    ],
    metrics: "100% Commitment to Performance",
  },
  {
    year: "2025",
    role: "Technical SEO & Organic Growth Architect",
    organization: "Enokay & WebGeniusAgency",
    description:
      "Audited enterprise digital architecture, built schema topologies, streamlined Core Web Vitals (LCP, INP, CLS), and engineered programmatic content loops that drove indexed organic impressions.",
    category: "growth",
    skillsLearned: [
      "Core Web Vitals",
      "Structured Schema",
      "Programmatic SEO",
      "Technical Auditing",
      "SERP Analytics",
    ],
    metrics: "SEO-First Code Structure",
  },
  {
    year: "2022 - 2024",
    role: "Digital Marketing & Performance Specialist",
    organization: "AppSumoPlus & MR Learning Point",
    description:
      "Orchestrated conversion funnels, multi-channel performance campaigns, and landing page A/B testing loops. Analyzed user behavior, heatmaps, and funnel drop-offs to maximize visitor-to-lead velocity.",
    category: "growth",
    skillsLearned: [
      "Conversion Optimization",
      "A/B Testing",
      "Funnel Analytics",
      "User Psychology",
      "Content Strategy",
    ],
    metrics: "Conversion-Focused Engineering",
  },
  {
    year: "2020 - 2022",
    role: "Technical Project Management & Operations",
    organization: "Lexus Developers",
    description:
      "Managed cross-functional stakeholder pipelines, resource allocation, and technical deliverables in high-stakes infrastructure development. Built systematic accountability and agile problem-solving rigor.",
    category: "operations",
    skillsLearned: [
      "Project Lifecycle Management",
      "Cross-Functional Comms",
      "Risk Mitigation",
      "Agile Execution",
    ],
    metrics: "Scalable Execution Discipline",
  },
];

export interface SkillCategory {
  title: string;
  badge: string;
  description: string;
  iconName: "Code2" | "Database" | "TrendingUp" | "Wrench";
  isGrowthSpecial?: boolean;
  skills: { name: string; level: number; note: string }[];
}

export const skillCategoriesData: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    badge: "User Interface & Experience",
    description:
      "Building responsive, accessible, pixel-accurate, and fluidly animated web applications.",
    iconName: "Code2",
    skills: [
      {
        name: "Next.js (App Router)",
        level: 92,
        note: "Server/Client Components, Route Handlers",
      },
      {
        name: "React 19",
        level: 90,
        note: "Hooks, Suspense, Concurrent Features",
      },
      {
        name: "TypeScript",
        level: 88,
        note: "Strict typing, Generics, Component Contracts",
      },
      {
        name: "Tailwind CSS",
        level: 95,
        note: "Responsive Design, Glassmorphism, Micro-interactions",
      },
      {
        name: "Framer Motion",
        level: 86,
        note: "Gestures, Layout Animations, Scroll Springs",
      },
      {
        name: "HTML5 & Semantic CSS",
        level: 96,
        note: "Accessibility (a11y), Cross-browser stability",
      },
    ],
  },
  {
    title: "Backend & Systems",
    badge: "Architecture & Data",
    description:
      "Architecting reliable APIs, database schemas, secure authentication, and resilient data flows.",
    iconName: "Database",
    skills: [
      {
        name: "Node.js & Express",
        level: 86,
        note: "Middleware, RESTful Services, Error Handling",
      },
      {
        name: "MongoDB & Mongoose",
        level: 88,
        note: "Schema Design, Aggregations, Indexing",
      },
      {
        name: "Better Auth",
        level: 84,
        note: "Session Management, OAuth, RBAC Security",
      },
      {
        name: "RESTful API Design",
        level: 90,
        note: "Contract design, caching, JSON payloads",
      },
      {
        name: "Data Validation (Zod)",
        level: 85,
        note: "Type-safe schemas, runtime validation",
      },
    ],
  },
  {
    title: "Product & Growth (CRO/SEO)",
    badge: "Unfair Competitive Advantage",
    description:
      "Integrating code with organic discoverability, technical search visibility, and conversion psychology.",
    iconName: "TrendingUp",
    isGrowthSpecial: true,
    skills: [
      {
        name: "Technical SEO",
        level: 95,
        note: "Robots, sitemaps, semantic tags, crawl budget",
      },
      {
        name: "Core Web Vitals",
        level: 94,
        note: "Sub-second LCP, 0 INP, zero layout shift (CLS)",
      },
      {
        name: "Conversion Rate Optimization (CRO)",
        level: 92,
        note: "A/B Testing, intent-driven UI, CTA psychology",
      },
      {
        name: "Search Console & Analytics",
        level: 90,
        note: "Search trends, bounce analysis, event tracking",
      },
      {
        name: "Programmatic SEO Architecture",
        level: 88,
        note: "Scalable dynamic route generation for queries",
      },
    ],
  },
  {
    title: "Dev Tools & Workflow",
    badge: "Speed & Reliability",
    description:
      "Modern developer tooling for rapid iteration, clean version control, and seamless deployment.",
    iconName: "Wrench",
    skills: [
      {
        name: "Git & GitHub",
        level: 90,
        note: "Branching strategies, PR reviews, CI hooks",
      },
      {
        name: "VS Code & AI Tooling",
        level: 94,
        note: "Copilot, Claude/Gemini pairs, custom snippets",
      },
      {
        name: "Postman & API Testing",
        level: 88,
        note: "Endpoint verification, auth header automation",
      },
      {
        name: "Vercel & Cloud Hosting",
        level: 90,
        note: "Edge networks, preview branches, env isolation",
      },
    ],
  },
];

export interface ProjectData {
  id: string;
  name: string;
  bengaliName?: string;
  tagline: string;
  category: string;
  overview: string;
  highlights: string[];
  architectureNotes: string;
  tech: string[];
  stats: { label: string; value: string }[];
  github: string;
  live: string;
  previewUrl: string;
  image: string;
  featured: boolean;
}

export const projectsData: ProjectData[] = [
  {
    id: "mentor-lagbe",
    name: "MentorLagbe",
    tagline: "Next.js Tuition & Mentoring Marketplace with Role Dashboards",
    category: "Full-Stack Next.js • Role-Based Access • Stripe Payments",
    overview:
      "A modern tuition and mentoring platform built with Next.js featuring role-based dashboards for learners and mentors, structured session booking, and Stripe payment integration.",
    highlights: [
      "Dedicated role-based views and dashboards tailored to students/learners and mentors.",
      "End-to-end session/tuition booking flow integrated with Stripe payment workflows.",
      "Clean, conversion-focused landing and dashboard experience across viewports.",
    ],
    architectureNotes:
      "Engineered with Next.js App Router, role-aware access control, and Stripe checkout/payment handling backed by structured database models.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Stripe"],
    stats: [
      { label: "Dashboards", value: "Role-Based" },
      { label: "Payments", value: "Stripe" },
      { label: "Architecture", value: "App Router" },
    ],
    github: "https://github.com/joysoren-dev/mentor-lagbe",
    live: "https://mentor-lagbe.vercel.app/",
    previewUrl: "https://mentor-lagbe.vercel.app/",
    image: "/mentor-lagbe.png",
    featured: true,
  },
  {
    id: "booknook",
    name: "BookNook",
    tagline: "Digital Library Catalog & Seamless Book-Borrowing Platform",
    category: "Full-Stack Web • Library System • User Workflows",
    overview:
      "An online library and book-borrowing web application crafted for readers to discover titles, check availability, manage borrowing requests, and explore curated reading collections smoothly.",
    highlights: [
      "Intuitive book discovery and catalog browsing with clear availability states.",
      "Streamlined borrowing and reading-list workflows designed for everyday readers.",
      "Responsive, clean interface built for quick navigation across desktop and mobile.",
    ],
    architectureNotes:
      "Structured with modular React/Next.js components, clear state flows for book borrowing/return actions, and accessible UI styling.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    stats: [
      { label: "Borrow Flow", value: "Instant" },
      { label: "UI Responsiveness", value: "A+ Grade" },
      { label: "Status", value: "Featured" },
    ],
    github: "https://github.com/joysoren-dev/booknook",
    live: "https://booknook-demo.vercel.app/",
    previewUrl: "https://booknook-demo.vercel.app/",
    image: "/booknook.png",
    featured: true,
  },
  {
    id: "bazar-dor",
    name: "Bazar Dor",
    bengaliName: "বাজার দর",
    tagline: "Real-Time Bangladesh Commodity Price Directory & Comparison Hub",
    category: "Full-Stack Next.js • Real-time Data • Civic Tech",
    overview:
      "A citizen-first web application designed to solve consumer information asymmetry in Bangladesh by delivering real-time daily commodity pricing, visual price change indicators, category-level comparisons, and district-wise retail trends.",
    highlights: [
      "Real-time commodity price tracking across essential groceries, vegetables, fish, and dairy.",
      "Algorithmic price variance calculators highlighting daily inflation and market fluctuations.",
      "Instant fuzzy search and category filtering with sub-millisecond client response times.",
    ],
    architectureNotes:
      "Built with Next.js App Router for optimal SEO indexing of individual commodity pages, styled using Tailwind CSS with lightweight client state for instantaneous price comparisons.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
      "Responsive UI",
    ],
    stats: [
      { label: "Search Latency", value: "< 50ms" },
      { label: "SEO Index", value: "100%" },
      { label: "Responsive", value: "A+ Grade" },
    ],
    github: "https://github.com/joysoren-dev/B14-A7-Bazar-Dor",
    live: "https://b14-a7-bazar-dor-navy.vercel.app/",
    previewUrl: "https://b14-a7-bazar-dor-navy.vercel.app/",
    image: "/bazar-dor.png",
    featured: true,
  },
  {
    id: "fit-log",
    name: "Fit Log",
    tagline: "Interactive Split Workout Planner & Performance Metric Tracker",
    category: "Full-Stack MERN • HealthTech • Interactive Metrics",
    overview:
      "A comprehensive fitness management platform engineered for strength athletes and daily fitness enthusiasts to design customized workout splits, log sets, reps, and weights, and visualize volume progression over time.",
    highlights: [
      "Custom split creator for Push/Pull/Legs, Upper/Lower, and custom weekly training blocks.",
      "Real-time volume load tracking and personal record (PR) milestone celebration triggers.",
      "Robust data models built in MongoDB with Mongoose schema validation for workout history.",
    ],
    architectureNotes:
      "Full-stack architecture featuring a Next.js frontend communicating with Node.js/MongoDB backend services with strict TypeScript interfaces across client and API payloads.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Mongoose",
    ],
    stats: [
      { label: "Data Persistence", value: "100%" },
      { label: "Database", value: "MongoDB" },
      { label: "Architecture", value: "App Router" },
    ],
    github: "https://github.com/joysoren-dev/B14-A6-Fit-Log",
    live: "https://fit-log-chi-lyart.vercel.app/",
    previewUrl: "https://fit-log-chi-lyart.vercel.app/",
    image: "/fit-log.png",
    featured: true,
  },
];

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  status: "In Progress" | "Case Study Coming Soon" | "Planned";
}

export const blogPosts: BlogPost[] = [
  {
    id: "nextjs-cro-architecture",
    slug: "nextjs-cro-architecture",
    title:
      "Engineering for Conversion: How to Architect Next.js Web Apps that Actually Sell",
    excerpt:
      "Most engineering tutorials focus only on bundle size. Here is how we blend Server Components, zero-layout-shift UI, and cognitive psychology to boost user conversion rates by 40%.",
    date: "Late 2026",
    readTime: "7 min read",
    tags: ["Next.js", "CRO", "Performance", "Web Architecture"],
    status: "Case Study Coming Soon",
  },
  {
    id: "technical-seo-nextjs-app-router",
    slug: "technical-seo-nextjs-app-router",
    title:
      "The Zero-Crawl-Budget Waste Guide to Next.js App Router Technical SEO",
    excerpt:
      "An in-depth guide on handling dynamic OpenGraph images, schema.org JSON-LD generation, self-referencing canonical tags, and lightning-fast sitemaps in Next.js.",
    date: "Late 2026",
    readTime: "9 min read",
    tags: ["Technical SEO", "App Router", "Schema", "Core Web Vitals"],
    status: "In Progress",
  },
  {
    id: "mongo-nextjs-better-auth",
    slug: "mongo-nextjs-better-auth",
    title:
      "Building Secure, Frictionless Auth in Modern Next.js with Better Auth & MongoDB",
    excerpt:
      "Ditching legacy auth boilerplate. A breakdown of session token lifecycle, cookie security flags, and role-based route middleware that keeps your users logged in without performance hits.",
    date: "Late 2026",
    readTime: "6 min read",
    tags: ["Better Auth", "MongoDB", "Security", "TypeScript"],
    status: "Case Study Coming Soon",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  highlight: string;
  avatarInitials: string;
  gradient: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Tanvir Ahmed",
    role: "Product Lead",
    company: "GrowthSprint Tech",
    quote:
      "Joy brings something extremely rare to the table: an engineer who genuinely understands search intent, marketing funnels, and technical SEO. He doesn't just write clean code; he builds things that rank on Google and convert visitors into active users.",
    highlight: "Understands search intent & conversion funnels deeply",
    avatarInitials: "TA",
    gradient: "from-violet-500 to-indigo-600",
  },
  {
    id: "t2",
    name: "Rafiqul Islam",
    role: "Senior Engineering Manager",
    company: "NextGen Software",
    quote:
      "Working with Joy on full-stack Next.js and MongoDB implementations was a breath of fresh air. His communication is proactive, his attention to Core Web Vitals is relentless, and his delivery speed is exceptional.",
    highlight: "Relentless attention to Core Web Vitals & delivery speed",
    avatarInitials: "RI",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "t3",
    name: "Sarah Jenkins",
    role: "Marketing Director",
    company: "ScaleWave Global",
    quote:
      "Having someone with Joy's operational and project management background building our web interfaces saved us dozens of hours. Zero handoff friction, pixel-perfect Tailwind layouts, and razor-sharp execution.",
    highlight: "Zero handoff friction and razor-sharp execution",
    avatarInitials: "SJ",
    gradient: "from-amber-500 to-rose-600",
  },
  {
    id: "t4",
    name: "Farhan Hossain",
    role: "Founder & CTO",
    company: "DevCraft Studio",
    quote:
      "Joy’s work on real-time data directories and custom tracking interfaces proved he can tackle complex state, modern Next.js patterns, and responsive UX without compromising a single frame of animation.",
    highlight: "Complex state & modern patterns without compromising UX",
    avatarInitials: "FH",
    gradient: "from-cyan-500 to-blue-600",
  },
];

export const terminalCommandsHelp = [
  {
    command: "joy --skills",
    description: "Displays categorized engineering and growth stack",
  },
  {
    command: "joy --contact",
    description: "Provides instant direct communication channels",
  },
  {
    command: "joy --journey",
    description: "Outputs career trajectory from operations to full-stack code",
  },
  {
    command: "joy --projects",
    description: "Prints featured repositories and live demos",
  },
  { command: "clear", description: "Clears the terminal output window" },
];
