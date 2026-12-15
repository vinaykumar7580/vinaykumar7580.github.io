// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Vinaykumar Hatwar",
  firstName: "Vinaykumar",
  role: "Full Stack Developer",
  location: "Bhandara, Maharashtra",
  email: "vinayhatwar16@gmail.com",
  phone: "+91 9011752350",
  avatar: "https://avatars.githubusercontent.com/u/107460290?v=4",
  resume: `${process.env.PUBLIC_URL}/Vinaykumar_Hatwar_Resume.pdf`,
  github: "https://github.com/vinaykumar7580",
  githubUser: "vinaykumar7580",
  linkedin: "https://www.linkedin.com/in/vinaykumar-hatwar-a508831a1/",
  summary:
    "Full Stack Developer with nearly 3 years of experience shipping healthcare and enterprise web apps with React.js, Next.js, Redux, Node.js, Express.js and MySQL — from database schema and REST APIs to dashboards, third-party integrations (Zoho Books, Firebase) and cron automation. I also build AI features with FastAPI, LangGraph and RAG.",
};

export const stats = [
  { value: 3, suffix: "", label: "Years building for the web", prefix: "~" },
  { value: 5, suffix: "+", label: "Healthcare modules shipped" },
  { value: 25, suffix: "+", label: "Public repositories" },
  { value: 1, suffix: "", label: "Full-stack AI platform" },
];

export const experience = [
  {
    company: "One Health Assist",
    role: "Full Stack Developer",
    period: "Jul 2024 — Dec 2026",
    location: "Mumbai, Maharashtra",
    stack: ["Next.js", "TypeScript", "Redux", "Tailwind CSS", "Node.js", "Express", "MySQL", "Redis", "Firebase", "Zoho Books", "Docker", "AWS"],
    points: [
      "Owned the Zoho Books integration with Node.js, Express.js and MySQL to sync invoices, purchase orders, journal entries, inventory and expenses for 500+ orders a month; automated bank-transaction settlement with cron jobs.",
      "Owned the Pill Reminder service end to end: database schema, REST APIs, medication scheduling with grouped medications, and Firebase push notifications for 5,000+ users.",
      "Owned the Corporate GPC module for wellness packages (sessions, lab tests, doctor consultations), with bulk employee onboarding via Excel upload, wellness challenges and an organisation Happiness Index.",
      "Developed the User Dashboard in Next.js, TypeScript, Redux and Tailwind CSS for 20,000+ users, covering health score, Healthlocker (vitals, diagnostics, lifestyle, nutrition), calorie and step trackers, appointment booking and expert Q&A.",
      "Owned and built the Wellness Expert Admin portal in Next.js for one-on-one and classroom sessions, calendar slot management, Health Circles, diet plans and expert earnings tracking.",
      "Reduced cached API and page response times from 3–5 s to 5–8 ms using MySQL indexes, pagination and Redis caching; reviewed teammates’ pull requests and fixed production bugs in Docker-deployed services on AWS.",
    ],
  },
  {
    company: "Dream Viewer Infotech",
    role: "Full Stack Developer",
    period: "Feb 2024 — Jun 2024",
    location: "Bounsi, Bihar",
    stack: ["React.js", "Redux", "REST APIs"],
    points: [
      "Developed billing and subscription features in React.js and Redux for a subscription billing platform, integrating the screens with backend REST APIs.",
    ],
  },
];

export const projects = [
  {
    title: "AgriMind AI",
    subtitle: "Smart Crop Intelligence Platform",
    featured: true,
    description:
      "Diagnoses crop diseases and analyses soil (NPK, pH) from photos using a LangGraph pipeline: Gemini vision analysis, crop-aware RAG retrieval, JSON diagnosis and schema validation with retry. A LangGraph farm agent uses LangChain tools for knowledge search, live weather (OpenWeatherMap) and mandi prices (Agmarknet), with a grounding check that rejects doses or prices not found in tool data. Ships JWT-authenticated FastAPI REST APIs and a farmer community feed in Next.js, deployed on Vercel, Render and TiDB Cloud.",
    highlights: [
      "Retrieval hit@3: 88% → 98%",
      "Wrong-crop results: 25% → 0%",
      "FAISS KB with Hinglish query expansion",
      "47 pytest tests + GitHub Actions CI",
    ],
    stack: ["Python", "FastAPI", "Next.js", "LangGraph", "LangChain", "RAG", "FAISS"],
    live: "https://agrimind-ai-frontend.vercel.app",
    code: "https://github.com/vinaykumar7580/agrimind-ai-frontend",
    codeBackend: "https://github.com/vinaykumar7580/agrimind-ai-backend",
    gradient: ["#16a34a", "#22d3ee"],
    emoji: "🌾",
  },
  {
    title: "DocChat",
    subtitle: "Chat with your PDFs",
    description:
      "Upload PDFs and ask questions in plain language. Every answer shows the exact quote and page it came from, and the server checks each quote against the PDF text first. If nothing can be verified, the app says so instead of guessing.",
    stack: ["Next.js", "TypeScript", "Express.js", "TiDB Vector", "Gemini API", "Tailwind CSS"],
    live: "https://docchat-web-p23o.onrender.com",
    code: "https://github.com/vinaykumar7580/virallens-chat-with-docs",
    image: `${process.env.PUBLIC_URL}/projects/docchat.webp`,
    gradient: ["#0891b2", "#6366f1"],
  },
  {
    title: "Anti-Chess",
    subtitle: "Two-player chess variant",
    description:
      "A browser chess game with reversed goals: you win by losing all your pieces. Valid moves are highlighted, captures are mandatory, and turns and game over are handled for two players on one screen.",
    stack: ["React.js", "Chakra UI", "React Router"],
    live: "https://chess-app-lyart.vercel.app",
    code: "https://github.com/vinaykumar7580/Pice-Tech",
    image: `${process.env.PUBLIC_URL}/projects/anti-chess.webp`,
    gradient: ["#7c3aed", "#334155"],
  },
  {
    title: "HealthKart Clone",
    subtitle: "E-commerce · Team project",
    description:
      "A learning clone of the HealthKart health-supplement store, built with a team. Covers signup and login, product listing and detail pages, cart, payment and order pages, plus an admin login.",
    stack: ["React.js", "Redux", "Chakra UI", "Node.js", "Express.js", "MongoDB"],
    live: "https://healthkart-clone-kappa.vercel.app",
    code: "https://github.com/vinaykumar7580/Healthkart-Clone",
    codeBackend: "https://github.com/vinaykumar7580/Healthkart-backend",
    image: `${process.env.PUBLIC_URL}/projects/healthkart.webp`,
    gradient: ["#0d9488", "#22d3ee"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Redux", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Cron Jobs", "FastAPI", "JWT Auth"] },
  { title: "Data", items: ["MySQL", "MongoDB", "Redis", "TiDB", "FAISS"] },
  { title: "AI / LLM", items: ["LangChain", "LangGraph", "RAG", "Gemini API"] },
  {
    title: "Tools",
    items: ["Git", "GitHub Actions", "Pytest", "Postman", "Docker", "AWS", "Jira", "Firebase", "Zoho Books API", "Vercel", "Render"],
  },
];

export const softSkills = [
  { title: "Ownership", text: "Taking modules from database schema to production and looking after them." },
  { title: "Teamwork", text: "Reviewing teammates' pull requests and delivering features together." },
  { title: "Problem solving", text: "Tracking down slow APIs and production bugs, then fixing the cause." },
  { title: "Communication", text: "Explaining technical decisions and progress clearly." },
];

export const certifications = [
  { title: "Full Stack Web Developer", issuer: "Masai School" },
  { title: "Prompt Engineering", issuer: "Masai School" },
];

export const education = [
  {
    school: "Masai School",
    degree: "Full Stack Web Development Program",
    period: "Apr 2022 — Nov 2023",
  },
  {
    school: "S. N. Mor College, Tumsar",
    degree: "Bachelor of Science (PCM)",
    period: "2016 — 2019",
  },
];

// EmailJS keys are public by design (they only allow sending via your template).
export const emailjs = {
  service: "service_ssztkgm",
  template: "template_8bnsttd",
  publicKey: "lpGIUSyYbXJhYzab6",
};
