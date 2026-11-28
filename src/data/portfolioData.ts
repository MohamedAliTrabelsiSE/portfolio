export type Experience = {
  role: string
  company: string
  period: string
  location: string
  bullets: string[]
  stack: string[]
}

export type Project = {
  name: string
  period?: string
  summary: string
  description: string
  stack: string[]
  highlights: string[]
  url?: string
  demoUrl?: string
  demoLabel?: string
  demoComingSoon?: boolean
  image?: string
  imageFit?: "cover" | "contain"
  featured?: boolean
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export const portfolioData = {
  name: "Mohamed Ali Trabelsi",
  headline: "Software Engineer | Backend & AI Systems",
  tagline:
    "I build backend services and real-time AI systems. At IT Strategix, I helped reduce API response times by 35%. My open-source work includes a streaming voice agent and a Python job-search assistant.",
  location: "Tunis, Tunisia",
  email: "trabelsi.mohamedali.dev@gmail.com",
  phone: "+216 28 751 504",
  socials: {
    github: "https://github.com/MohamedAliTrabelsiSE",
    linkedin: "https://linkedin.com/in/mohamedalitrabelsi",
  },

  profile:
    "Software engineer with two years of industry experience building backend services for web and mobile products with TypeScript, NestJS, PostgreSQL, and MongoDB. Contributed to production deployments and helped reduce API response times by 35% at IT Strategix. Built open-source projects involving real-time voice streaming, validated LLM tool calls, and Python workflow automation.",

  lookingFor:
    "Looking for Backend Engineer and Software Engineer — AI Systems roles.",
  availability: "Open to relocation in Europe and remote work",
  metrics: [
    { value: "35%", label: "faster APIs at IT Strategix" },
    { value: "CI + e2e", label: "voice agent runs without an API key" },
  ],

  experience: [
    {
      role: "Full-Stack Engineer",
      company: "IT Strategix",
      period: "Sep 2024 – present",
      location: "Tunis, Tunisia",
      bullets: [
        "Cut API response times by 35% on the REST APIs and backend services I build and maintain in NestJS and TypeScript for web and mobile products, on PostgreSQL and MongoDB.",
        "Take part in architecture decisions across several client projects, as one of two backend engineers on the team, with the team lead.",
        "Take part in production deployments across several client projects (details confidential).",
        "Write Jest tests for the backend services and APIs.",
        "Maintain CI/CD pipelines in GitHub Actions.",
        "Work in 2–3 week sprints with cross-functional teams to pin down requirements for new features.",
        "Build features on the React Native (Expo) apps that use these APIs.",
      ],
      stack: [
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "MongoDB",
        "React Native",
        "Expo",
        "Python",
        "Jest",
        "GitHub Actions",
      ],
    },
    {
      role: "Full-Stack Developer Intern",
      company: "NAXXUM GROUP",
      period: "Jul – Aug 2024 and Jun – Jul 2025",
      location: "Tunis, Tunisia",
      bullets: [
        "Built backend services and responsive interfaces for an online teaching platform, including real-time student monitoring.",
        "Worked on backend scalability and frontend performance of an educational platform, and added AI-powered recommendations.",
      ],
      stack: ["Node.js", "Express", "React", "MongoDB", "REST APIs"],
    },
    {
      role: "End-of-Studies Intern",
      company: "SIGA",
      period: "Feb – Jun 2023",
      location: "Tunis, Tunisia",
      bullets: [
        "Built a task-tracking web application with Spring Boot, Angular and PostgreSQL.",
        "Wrote the REST APIs and the user management module used by internal teams.",
      ],
      stack: ["Java", "Spring Boot", "Angular", "PostgreSQL"],
    },
  ] satisfies Experience[],

  education: [
    {
      school: "ESPRIT",
      degree: "Engineering Degree in Software Engineering",
      period: "2023 – 2026",
      location: "Tunis, Tunisia",
    },
    {
      school: "Faculty of Sciences of Tunis (FST)",
      degree: "Bachelor's Degree in Computer Science",
      period: "2020 – 2023",
      location: "Tunis, Tunisia",
    },
  ],

  projects: [
    {
      name: "Realtime Voice Agent",
      summary: "AI voice receptionist. Speech-to-speech booking over WebSocket.",
      description:
        "NestJS backend that streams microphone audio to the OpenAI Realtime API. The model books, finds, and cancels appointments through typed tools. Mock mode runs the full stack offline without an API key.",
      featured: true,
      url: "https://github.com/MohamedAliTrabelsiSE/realtime-voice-agent",
      image: "/projects/voice-cover.png",
      stack: [
        "NestJS",
        "TypeScript",
        "OpenAI Realtime",
        "WebSocket",
        "Zod",
        "Jest",
        "Docker",
      ],
      highlights: [
        "WebSocket audio streaming with barge-in, to and from the realtime model",
        "Appointment tools validated with Zod, with structured errors returned to the model",
        "Session tokens, a browser test lab, CI, and offline end-to-end tests with no API key",
      ],
    },
    {
      name: "Job Search Agency",
      summary:
        "Local Python workflow for public job boards. You decide whether to apply.",
      description:
        "A deterministic Python workflow with coding-assistant integration. It collects jobs from public Ashby, Lever, and Greenhouse boards, explains eligibility and skill gaps, flags uncertain cases, and checks résumé drafts against confirmed candidate facts. The user makes the final application decision.",
      featured: true,
      url: "https://github.com/MohamedAliTrabelsiSE/job-search-agency",
      image: "/projects/job-search-cover.png",
      imageFit: "contain",
      stack: ["Python", "SQLite", "Public ATS APIs", "GitHub Actions"],
      highlights: [
        "Collects openings from public Ashby, Lever, and Greenhouse boards",
        "Explains eligibility and skill gaps, and flags uncertain cases",
        "Checks résumé drafts against confirmed facts before you decide",
      ],
    },
    {
      name: "Delivery Route Tracker",
      summary: "Courier map on a phone with live tracking and no Google Maps key.",
      description:
        "Expo app and NestJS API for a driver tour and a customer tracking code. Routing and geocoding use OSRM and Nominatim on OpenStreetMap. A WebSocket stream moves the driver, updates the ETA, and redraws the road still left.",
      featured: true,
      url: "https://github.com/MohamedAliTrabelsiSE/delivery-route-tracker",
      image: "/projects/tracker-cover.png",
      stack: [
        "NestJS",
        "Expo",
        "React Native",
        "TypeScript",
        "WebSocket",
        "OSRM",
        "OpenStreetMap",
      ],
      highlights: [
        "Live WebSocket updates for position, ETA, geofences, and the road still left",
        "OSRM routing falls back to straight lines when a request fails",
        "Shared geo package, mock providers, and Playwright end-to-end tests",
      ],
    },
    {
      featured: false,
      name: "Smart delivery mobile app (CONFIRMIA)",
      demoComingSoon: true,
      summary: "Capstone, pre-production, confidential. Logistics app with three roles, live tracking and an AI voice assistant.",
      description:
        "Microservices backend in NestJS. Services talk through RabbitMQ; data is in Supabase and MongoDB. Deployed to pre-production on DigitalOcean; mobile builds with Expo EAS.",
      stack: [
        "NestJS",
        "React Native",
        "Expo",
        "RabbitMQ",
        "Supabase",
        "MongoDB",
        "Google Maps",
        "OpenAI Realtime",
        "DigitalOcean",
      ],
      highlights: [
        "Three roles in a single React Native / Expo codebase",
        "Real-time tracking with Google Maps and QR-code delivery confirmation",
        "Voice assistant in Tunisian Arabic (Darija) on the OpenAI Realtime model",
      ],
    },
    {
      featured: false,
      name: "GoTogether",
      summary: "Group travel planner. Groups, trips, expenses, chat, and a community feed.",
      description:
        "Friends create travel groups, plan trips together, split expenses, chat, and share tips in a community feed. The live demo lets you sign in as a sample traveler with no sign-up.",
      demoUrl: "https://gotogether-green.vercel.app/",
      image: "/projects/gotogether-cover.png",
      stack: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "MongoDB",
        "JWT",
        "Socket.io",
      ],
      highlights: [
        "Groups with invites and roles, trips with itinerary on a map",
        "Expense splitting, group and trip chat, community posts",
        "JWT sessions, email verification, password reset, and TOTP 2FA",
      ],
    },
    {
      name: "AI-powered education platform",
      demoUrl: "https://lnkd.in/p/dzaUgJsP",
      demoLabel: "Demo on LinkedIn",
      summary: "Mobile tutoring app where LLaMA matches students with teachers.",
      description:
        "Expo app and NestJS API on PostgreSQL. LLaMA personalizes tutoring and matches learners with teachers from their needs; the model stays behind the API.",
      stack: [
        "Expo",
        "React Native",
        "NestJS",
        "PostgreSQL",
        "TypeScript",
        "LLaMA",
      ],
      highlights: [
        "Personalized tutoring flows",
        "Automatic student–teacher matching",
        "Mobile client on Expo, API on NestJS",
      ],
    },
    {
      name: "AI-powered fitness coaching app (GainUP)",
      summary: "Beginner iOS coach with Gemini and Mistral behind the API.",
      description:
        "Swift client, NestJS API and MongoDB. Gemini and Mistral generate training programs from user goals and are isolated in the API.",
      stack: ["Swift", "NestJS", "MongoDB", "Gemini", "Mistral AI"],
      highlights: [
        "Custom training plans from user goals",
        "Gemini and Mistral isolated in the API",
        "Beginner-friendly mobile interface",
      ],
    },
  ] satisfies Project[],

  skillGroups: [
    {
      title: "Programming languages",
      skills: ["TypeScript", "JavaScript", "Java", "Python"],
    },
    {
      title: "Backend",
      skills: [
        "NestJS",
        "Node.js",
        "Express",
        "Spring Boot",
        "REST APIs",
        "Microservices",
        "RabbitMQ",
        "WebSocket",
        "Socket.io",
        "JWT",
      ],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "SQLite", "Supabase"],
    },
    {
      title: "AI",
      skills: [
        "OpenAI Realtime API",
        "Function calling",
        "LLaMA",
        "Gemini",
        "Mistral",
        "Prompt engineering",
      ],
    },
    {
      title: "Frontend and mobile",
      skills: [
        "React",
        "React Native",
        "Expo",
        "Next.js",
        "Tailwind CSS",
        "Angular",
        "Swift",
      ],
    },
    {
      title: "DevOps",
      skills: [
        "Docker",
        "GitHub Actions",
        "CI/CD",
        "DigitalOcean",
        "Vercel",
        "Firebase",
        "Git",
      ],
    },
    {
      title: "Testing",
      skills: ["Jest", "Playwright", "Python unittest"],
    },
  ] satisfies SkillGroup[],

  languages: [
    { label: "Arabic", level: "Native" },
    { label: "English", level: "C1" },
    { label: "French", level: "B2" },
  ],

  community: [
    "Tunisian Red Crescent",
    "IEEE Student Branch, FST",
    "Engineers Spark, FST",
    "Hult Prize, ESSEC Tunis",
  ],
}
