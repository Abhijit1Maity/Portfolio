// Edit this file to make the portfolio yours. Everything on the site reads from here.

export const profile = {
  name: "Abhijit Maity",
  firstName: "Abhijit",
  lastName: "Maity",
  age: 23,
  role: "Developer",
  headline: "Full Stack Engineer",
  rolesCycle: ["Full Stack Engineer", "AI App Builder", "UI Craftsman"],
  tagline: "I love building, breaking, and shipping thoughtful software.",
  availability: "Open to opportunities",
  bullets: [
    "Building fast, resilient web apps with React, Node.js, and MongoDB.",
    "Exploring system design, RAG pipelines, and generative AI workflows.",
    "Obsessed with crisp interfaces, micro-interactions, and clean architecture.",
  ],
  now: "Designing AI-assisted developer tools and sharpening distributed systems fundamentals.",
  location: "Odisha, India",
  timezone: "Asia/Kolkata", // IANA timezone, used for the live clock & atmospheric sky
  email: "abhijit.maity8018@gmail.com",
  pronouns: "he/him",
  website: "abhijitmaity.dev",
  github: "Abhijit1Maity", // live contributions loaded automatically
  avatar: "/avatar.jpg", // stored in /public/avatar.jpg (falls back to initials if missing)
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/Abhijit1Maity" },
    { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/your-handle" },
    { label: "X", icon: "x", url: "https://x.com/your-handle" },
    { label: "LeetCode", icon: "code", url: "https://leetcode.com/your-handle" },
    { label: "Resume", icon: "file", url: "https://example.com/resume.pdf" },
  ],
};

export const skillRows = [
  ["React", "JavaScript", "TypeScript", "Next.js", "HTML5", "CSS3", "LangChain", "Pinecone", "Qdrant"],
  ["Node.js", "Express", "MongoDB", "PostgreSQL", "Docker", "AWS", "Git", "Vercel", "Supabase", "Linux"],
];

export const skillCategories = [
  {
    title: "Frontend & UI",
    description: "Responsive, accessible interfaces with tactile motion.",
    items: ["React", "JavaScript", "TypeScript", "Next.js", "HTML5", "CSS3"],
  },
  {
    title: "Backend & Data",
    description: "APIs, databases, and scalable server foundations.",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    title: "AI & Cloud",
    description: "LLM tooling, retrieval pipelines, and shipping pipelines.",
    items: ["LangChain", "Pinecone", "Qdrant", "Docker", "AWS", "Git", "Vercel", "Linux"],
  },
];

export const projects = [
  {
    slug: "devnote-studio",
    title: "DevNote Studio",
    summary: "Local-first markdown workspace with semantic search across notes.",
    description:
      "A calm, fast knowledge workspace built for developers who live in markdown. Organizes snippets, architecture decisions, and reading notes with instant fuzzy and vector-backed recall, keyboard-first navigation, and clean light/dark reading modes.",
    highlights: [
      "Keyboard-driven command palette for switching notes, tags, and views in milliseconds.",
      "Bidirectional backlinks and live split-pane markdown preview with syntax highlighting.",
      "Offline-ready persistence with optional cloud sync and export to clean HTML/PDF.",
    ],
    status: "Live",
    year: "2026",
    role: "Full Stack",
    theme: "workspace",
    tags: ["React", "Node.js", "MongoDB", "LangChain"],
    live: "https://example.com",
    repo: "https://github.com/your-github-username/devnote-studio",
    image: "", // e.g. "/projects/devnote-studio.png"
  },
  {
    slug: "pulse-weather",
    title: "Pulse Weather",
    summary: "Hyper-local weather & air quality dashboard with hourly insights.",
    description:
      "A sleek weather companion that pairs real-time conditions with atmospheric air-quality trends, UV advisories, and smart commute windows. Designed around clarity at a glance with responsive data visualizations and dynamic sky themes.",
    highlights: [
      "Real-time forecasts powered by OpenWeatherMap with graceful caching and retry logic.",
      "Adaptive theme palette that shifts subtly with local sunrise, sunset, and conditions.",
      "Saved cities switcher with quick comparisons for temperature, humidity, and AQI.",
    ],
    status: "Live",
    year: "2025",
    role: "Frontend",
    theme: "weather",
    tags: ["React", "TypeScript", "REST API", "CSS3"],
    live: "https://example.com",
    repo: "https://github.com/your-github-username/pulse-weather",
    image: "",
  },
  {
    slug: "flowboard-tasks",
    title: "FlowBoard",
    summary: "Focused daily task manager with time-blocking and streak tracking.",
    description:
      "A distraction-free task planner crafted for deep work. Combines daily priorities, quick capture shortcuts, localStorage reliability, and weekly completion streaks without the clutter of bloated project management suites.",
    highlights: [
      "Instant drag-friendly prioritization between Backlog, Today, and Completed columns.",
      "Zero-signup local persistence with JSON backup/restore for complete ownership.",
      "Built-in focus timer paired with subtle completion statistics to sustain momentum.",
    ],
    status: "In progress",
    year: "2026",
    role: "Design & Build",
    theme: "tasks",
    tags: ["React", "JavaScript", "Vite", "Express"],
    live: "",
    repo: "https://github.com/your-github-username/flowboard",
    image: "",
  },
];
