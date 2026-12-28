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
  serverGithub?: string;
  live: string;
  previewUrl: string;
  image: string;
  featured: boolean;
}

export const projectsData: ProjectData[] = [
  {
    id: "pixelmart",
    name: "PixelMart",
    bengaliName: "পিক্সেলমার্ট",
    tagline:
      "Multi-Vendor Digital Asset Marketplace with Stripe & AI-Assisted Discovery",
    category: "Full-Stack Next.js • Marketplace • Stripe & Gemini AI",
    overview:
      "A decoupled multi-vendor digital product marketplace for UI kits, Next.js starters, and print/packaging templates featuring role-based dashboards, Stripe checkout, Better Auth, and Gemini AI Finder.",
    highlights: [
      "Role-based buyer, seller, and admin dashboards with cart and checkout flow.",
      "Decoupled client and server repositories supporting synchronized auth and payment workflows.",
      "Gemini AI Finder, App Router metadata/favicon setup, and light/dark theme support.",
    ],
    architectureNotes:
      "Split into pixelmart-client (Next.js App Router UI on Vercel) and pixelmart-server (backend APIs, Better Auth, and Stripe payment processing).",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Stripe",
      "Better Auth",
      "Gemini AI",
    ],
    stats: [
      { label: "Seller Net", value: "90%" },
      { label: "Platform Fee", value: "10%" },
      { label: "Architecture", value: "App Router" },
    ],
    github: "https://github.com/joysoren-dev/pixelmart-client",
    serverGithub: "https://github.com/joysoren-dev/pixelmart-server",
    live: "https://pixelmart-client-gamma.vercel.app/",
    previewUrl: "https://pixelmart-client-gamma.vercel.app/",
    image: "/pixelmart.png",
    featured: true,
  },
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
    github: "https://github.com/joysoren-dev/mentorlagbe-client",
    serverGithub: "https://github.com/joysoren-dev/mentorlagbe-server",
    live: "https://mentorlagbe-client-eight-phi.vercel.app/",
    previewUrl: "https://mentorlagbe-client-eight-phi.vercel.app/",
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
    github: "https://github.com/joysoren-dev/booknook-client",
    serverGithub: "https://github.com/joysoren-dev/booknook-server",
    live: "https://booknook-client-gamma.vercel.app/",
    previewUrl: "https://booknook-client-gamma.vercel.app/",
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

export type BlogCategory = "Full-Stack Engineering" | "Digital Marketing & SEO";

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  title: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  sections: BlogSection[];
  keyTakeaway: string;
  relatedSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "mentorlagbe-role-dashboards-stripe",
    slug: "mentorlagbe-role-dashboards-stripe",
    category: "Full-Stack Engineering",
    title:
      "Architecting Role-Based Dashboards & Stripe Checkout in Next.js: Lessons from MentorLagbe",
    metaDescription:
      "A practical architectural breakdown of building role-based learner and mentor dashboards alongside reliable Stripe payment flows in Next.js.",
    excerpt:
      "Multi-role applications break down quickly when permissions and payment states are scattered across UI components. Here is how I structured clear role boundaries and predictable Stripe checkout flows in MentorLagbe.",
    publishedAt: "November 20, 2026",
    readTime: "6 min read",
    tags: ["Next.js", "Role-Based Access", "Stripe", "TypeScript"],
    sections: [
      {
        heading: "1. Separating Role Permissions at the Boundary",
        body: "When building a tuition and mentoring marketplace like MentorLagbe, students and mentors share the same domain entities—sessions, schedules, and reviews—but interact with completely different workflows. Instead of scattering conditional checks inside every button, separating dashboard layouts and route guards by user role keeps components readable and prevents accidental privilege leaks.",
      },
      {
        heading: "2. Making Stripe Checkout State Predictable",
        body: "Payment integrations fail most often at the handoff between client redirects and database confirmation. Treating a booking as 'pending' until payment confirmation is verified ensures learners never lose a reserved slot and mentors never see unpaid bookings marked as confirmed. Clear loading, success, and cancellation states also reduce user anxiety during checkout.",
      },
      {
        heading: "3. Designing Dashboards for Daily Clarity",
        body: "A dashboard should answer two questions within three seconds: what needs attention right now, and what action comes next? Grouping upcoming sessions, payment status, and quick actions into scannable cards made both the learner and mentor experiences fast on mobile and desktop alike.",
      },
    ],
    keyTakeaway:
      "Centralize role authorization early and model payment states explicitly in your database—clean state transitions prevent 90% of marketplace edge-case bugs.",
    relatedSlugs: [
      "bazardor-booknook-search-state-ux",
      "content-strategy-conversion-engineering",
    ],
  },
  {
    id: "bazardor-booknook-search-state-ux",
    slug: "bazardor-booknook-search-state-ux",
    category: "Full-Stack Engineering",
    title:
      "Fast Search, Clean State, and MongoDB Modeling: Engineering Bazar Dor & BookNook",
    metaDescription:
      "How intentional MongoDB schema design and lightweight client filtering create instant search and borrowing workflows in modern web apps.",
    excerpt:
      "Users judge a directory or catalog app within seconds by how fast search responds and how clear availability looks. These engineering choices shaped both Bazar Dor and BookNook.",
    publishedAt: "November 12, 2026",
    readTime: "5 min read",
    tags: ["MongoDB", "React State", "System Design", "UX Engineering"],
    sections: [
      {
        heading: "1. Designing Schemas Around Real User Queries",
        body: "In BookNook, readers care first about whether a book is available to borrow right now; in Bazar Dor, shoppers care about today's price versus yesterday's price. Modeling those exact fields cleanly in MongoDB—rather than computing heavy joins on every page load—keeps API responses lean and predictable.",
      },
      {
        heading: "2. Sub-50ms Filtering Without Heavy State Libraries",
        body: "For catalog and commodity lists that are already loaded for the active view, derived filtering in React with memoized search queries delivers instant visual feedback on every keystroke. Avoiding unnecessary network round-trips for basic text filtering makes the interface feel native even on slower mobile connections.",
      },
      {
        heading: "3. Preventing Friction in Multi-Step User Actions",
        body: "Borrowing a book or comparing district-level prices should never require five page reloads. Keeping action feedback inline—updating availability badges immediately and validating inputs before submission—builds user trust and lowers drop-off.",
      },
    ],
    keyTakeaway:
      "Shape your database documents around the questions users ask most frequently, and keep client state derived rather than duplicated.",
    relatedSlugs: [
      "mentorlagbe-role-dashboards-stripe",
      "technical-seo-nextjs-app-router",
    ],
  },
  {
    id: "technical-seo-nextjs-app-router",
    slug: "technical-seo-nextjs-app-router",
    category: "Digital Marketing & SEO",
    title:
      "Technical SEO for Next.js Developers: How Code Architecture Drives Organic Search",
    metaDescription:
      "An actionable guide to semantic HTML, metadata generation, and Core Web Vitals optimization for Next.js applications.",
    excerpt:
      "Great content still struggles to rank if search crawlers hit slow rendering, missing metadata, or layout shifts. Here is how technical SEO and frontend engineering reinforce each other.",
    publishedAt: "November 4, 2026",
    readTime: "7 min read",
    tags: ["Technical SEO", "Core Web Vitals", "Next.js", "Search Growth"],
    sections: [
      {
        heading: "1. Server-Rendered Content Beats Client-Only Skeletons",
        body: "Search engines index clean, server-rendered HTML far more reliably than pages that hide primary headings and body copy behind client-side loading spinners. Using Next.js App Router server components for core page structure guarantees crawlers and link previews see complete, meaningful content immediately.",
      },
      {
        heading: "2. Core Web Vitals Are User Experience Metrics First",
        body: "Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) are not just ranking signals—they measure whether a visitor stays or bounces. Defining explicit image dimensions, prioritizing above-the-fold assets, and keeping client JavaScript focused directly improves both search visibility and engagement.",
      },
      {
        heading: "3. Semantic Hierarchy & Descriptive Metadata",
        body: "Every indexable route deserves a single clear H1, logical H2/H3 section headings, descriptive alt attributes, and unique title/description metadata aligned with real user search intent. Clean information architecture helps both search engines and human readers understand authority at a glance.",
      },
    ],
    keyTakeaway:
      "Treat Technical SEO as part of your component architecture—fast rendering, semantic headings, and zero layout shift compound organic growth over time.",
    relatedSlugs: [
      "content-strategy-conversion-engineering",
      "bazardor-booknook-search-state-ux",
    ],
  },
  {
    id: "content-strategy-conversion-engineering",
    slug: "content-strategy-conversion-engineering",
    category: "Digital Marketing & SEO",
    title:
      "Where Content Strategy Meets Web Engineering: Turning Visitors into Clients",
    metaDescription:
      "Lessons from managing 60+ content websites applied to modern web apps—how clarity, trust signals, and page speed drive conversions.",
    excerpt:
      "Having managed content and organic growth across 60+ websites before transitioning into full-stack engineering, I see the same conversion bottlenecks repeatedly. Here is how to fix them at the product level.",
    publishedAt: "October 26, 2026",
    readTime: "6 min read",
    tags: [
      "Content Strategy",
      "Digital Marketing",
      "CRO",
      "Authority Building",
    ],
    sections: [
      {
        heading: "1. Answer Intent Above the Fold",
        body: "Visitors arriving from LinkedIn, search, or social channels decide within five seconds whether a page is relevant to them. Pairing a specific value proposition with concrete proof—live demos, real metrics, or clear next steps—outperforms vague buzzwords every time.",
      },
      {
        heading: "2. Build Trust Through Specificity, Not Hype",
        body: "Across dozens of niche sites in health, sports, and consumer guides, articles that demonstrated real hands-on experience consistently earned higher engagement and repeat traffic than generic summaries. The same principle applies to developer portfolios and SaaS landing pages: show how a system works and why decisions were made.",
      },
      {
        heading: "3. Friction-Free Conversion Paths",
        body: "Whether a reader wants to book a call, download a resume, or explore a live project, the path from reading an insight to taking action should be one click away. Consistent visual hierarchy and responsive mobile layouts turn passive readers into qualified leads.",
      },
    ],
    keyTakeaway:
      "Traffic only matters when paired with clarity and trust—combine helpful, experience-backed content with fast, friction-free UI.",
    relatedSlugs: [
      "technical-seo-nextjs-app-router",
      "mentorlagbe-role-dashboards-stripe",
    ],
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
