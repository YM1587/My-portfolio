// Centralized portfolio data for Eugine Onyango Odhiambo
// Sourced from portfolio-6uhr.onrender.com and github.com/YM1587

export const profile = {
  name: "Eugine Onyango",
  fullName: "Eugine Onyango Odhiambo",
  birthName: "Ogutu",
  initials: "EO",
  status: "High Energy",
  age: 22,
  born: "Nov 08, 2003",
  location: "Nairobi / Chuka, Kenya",
  timezone: "EAT · GMT+3",
  headline: ["AI Engineer.", "Developer.", "Polymath."],
  tagline:
    "Computer Science finalist building intelligent systems, web products and resilient infrastructure from Nairobi, Kenya.",
  bio: [
    "I'm Eugine Onyango Odhiambo — a Computer Science finalist at Chuka University with a broad, practical skill set that spans AI engineering, web development, IT infrastructure, data analytics, and financial analysis. I don't fit neatly into one box, and I think that's a strength.",
    "On the AI side, I build real systems: a privacy-first content safety web extension (Aegis), a reinforcement learning–enhanced trading system, and a Whisper-powered transcription pipeline. On the web side, I've shipped live client work in WordPress, Shopify, and custom HTML/CSS/JS — including an international e-commerce store for a UK skincare brand.",
    "On the IT side, I've delivered Level I & II support at Kenya Airports Authority, maintaining enterprise systems like FIDS, AODB, ERP/SAP, and VPN for hundreds of daily users. I'm also trained in statistical analysis (SPSS & STATA), have done hands-on data analytics work as a freelancer, and hold certifications in Data Science, AI, and Professional Foundations from ALX Africa.",
    "I write, document, and communicate clearly — and I ship things that work.",
  ],
  domains: [
    "AI & Machine Learning",
    "Web Development",
    "IT Infrastructure",
    "Data Analytics",
    "Financial Analysis",
    "Computer Vision",
    "Automation & APIs",
    "Cybersecurity",
  ],
};

export const stats = [
  { value: 60, suffix: "+", label: "Public repositories" },
  { value: 665, suffix: "", label: "GitHub commits / year" },
  { value: 10, suffix: "", label: "Live deployed sites" },
  { value: 4, suffix: "", label: "Disciplines mastered" },
];

export const capabilities = [
  {
    title: "AI & ML Engineering",
    body: "Building end-to-end AI systems: LLM-powered pipelines, RAG workflows, computer vision, reinforcement learning agents, and privacy-first intelligent applications.",
    stack: ["Python", "PyTorch", "LangChain", "OpenCV", "RL"],
  },
  {
    title: "Web Development",
    body: "Full websites from scratch — custom HTML/CSS/JS, React/Next.js, WordPress/Elementor, Shopify e-commerce, and browser extensions. Ten live deployed sites across Kenya and the UK.",
    stack: ["Next.js", "React", "WordPress", "Shopify", "TypeScript"],
  },
  {
    title: "IT Support & Infrastructure",
    body: "Level I & II technical support, network setup (LAN/WAN, switches, routers), enterprise systems administration, ICT documentation, and cybersecurity fundamentals.",
    stack: ["LAN/WAN", "TCP/IP", "FIDS", "AODB", "ERP/SAP"],
  },
  {
    title: "Data & Financial Analysis",
    body: "Statistical analysis with SPSS & STATA, Python data pipelines, SQL, Excel-based financial reconciliation, and structured reporting for business decision-making.",
    stack: ["SPSS", "STATA", "SQL", "Python", "Excel"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  category: "AI & ML" | "Web Dev" | "E-Commerce" | "Systems";
  year: string;
  description: string;
  longDescription: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "aegis",
    index: "01",
    title: "Aegis",
    category: "AI & ML",
    year: "2024",
    description: "Privacy-First AI Content Safety — Browser Extension",
    longDescription:
      "A privacy-first AI content safety application built as a browser extension. Aegis screens text and images for harm directly inside the browser, without sending raw payloads to third-party servers. Designed around a privacy-first pipeline so sensitive data never leaves the user's device unencrypted — a real tool for everyday web safety.",
    stack: ["TypeScript", "LLM", "Browser Extension", "Privacy", "Content Safety"],
    link: "https://github.com/YM1587/aegis",
    linkLabel: "View Repository",
    repo: "github.com/YM1587/aegis",
    featured: true,
  },
  {
    id: "rl-trading",
    index: "02",
    title: "RL Trading System",
    category: "AI & ML",
    year: "2024",
    description: "Reinforcement Learning + Rule-Based Finance",
    longDescription:
      "A hybrid trading system that combines reinforcement learning agents with deterministic rule-based guardrails. The agent learns optimal entry/exit windows while traditional financial logic enforces risk limits — a safer union of machine intuition and human discipline. Built end-to-end in Python with Pandas-driven backtesting.",
    stack: ["Python", "Reinforcement Learning", "Finance", "Pandas", "NumPy"],
    link: "https://github.com/YM1587",
    linkLabel: "View on GitHub",
    repo: "github.com/YM1587",
    featured: true,
  },
  {
    id: "smart-ranch",
    index: "03",
    title: "Smart Ranch",
    category: "Systems",
    year: "2024",
    description: "Flutter mobile app — CS major project",
    longDescription:
      "A Dart/Flutter mobile application for livestock farm management: animal records, health tracking, breeding cycles, and inventory — all in the palm of a Kenyan pastoralist's hand. Built as the final-year Computer Science project for Chuka University, with a Firebase backend syncing across devices.",
    stack: ["Dart", "Flutter", "Firebase", "Mobile", "SQLite"],
    link: "https://github.com/YM1587/smart-ranch",
    linkLabel: "View Repository",
    repo: "github.com/YM1587/smart-ranch",
    featured: true,
  },
  {
    id: "zahari",
    index: "04",
    title: "Zahari Botanicals",
    category: "E-Commerce",
    year: "2024",
    description: "Shopify e-commerce build — UK skincare brand",
    longDescription:
      "A full Shopify e-commerce build for a UK-based skincare brand. End-to-end client management from scoping through delivery — theme customization, product catalogue, payment integration, and a polished storefront optimized for conversion. One of ten live deployed sites across Kenya and the UK.",
    stack: ["Shopify", "Liquid", "E-Commerce", "UK Client", "Conversion"],
    link: "https://zaharibotanicals.myshopify.com",
    linkLabel: "Visit Store",
    repo: "zaharibotanicals.myshopify.com",
    featured: true,
  },
  {
    id: "transcriber",
    index: "05",
    title: "Free Transcriber",
    category: "AI & ML",
    year: "2025",
    description: "Whisper AI transcription + speaker diarization",
    longDescription:
      "A free, offline transcription tool built with faster-whisper for CPU-friendly speech-to-text. Includes speaker diarization powered by librosa MFCC features and sklearn clustering — fully free, no API token, no cloud. Ships as both a Gradio web UI (port 7860) and a CLI alternative using pyannote.audio for higher-accuracy speaker labels.",
    stack: ["Python", "faster-whisper", "Gradio", "librosa", "sklearn", "pyannote"],
    link: "https://github.com/YM1587/Tools-",
    linkLabel: "View Repository",
    repo: "github.com/YM1587/Tools-",
    featured: true,
  },
  {
    id: "maestro",
    index: "06",
    title: "Maestro Document Harvester",
    category: "AI & ML",
    year: "2024",
    description: "FastAPI web scraper + document compliance triage",
    longDescription:
      "A two-part system: a FastAPI web scraper that crawls, ingests, and parses unstructured documents at scale, paired with a compliance triage layer that classifies documents against policy rules. Built for high-throughput back-office workflows where humans can't keep up with the document firehose.",
    stack: ["FastAPI", "Python", "NLP", "Web Scraping", "Compliance"],
    link: "https://github.com/YM1587",
    linkLabel: "View on GitHub",
    repo: "github.com/YM1587",
    featured: true,
  },
  {
    id: "splitly",
    index: "07",
    title: "Splitly — Audio / Video Clipper",
    category: "Systems",
    year: "2025",
    description: "Streamlit tool for chunking long media files",
    longDescription:
      "A Streamlit + ffmpeg tool branded Splitly that slices long audio and video files into configurable 1–30 minute chunks. Supports mp3, wav, m4a, mp4, mov, mkv and more. Containerized with Docker and exposed on port 8501 — the kind of utility you build when you've spent one too many nights manually trimming podcast recordings.",
    stack: ["Python", "Streamlit", "ffmpeg", "Docker"],
    link: "https://github.com/YM1587/Tools",
    linkLabel: "View Repository",
    repo: "github.com/YM1587/Tools",
  },
  {
    id: "eyes-watch",
    index: "08",
    title: "The Eyes Watch Media",
    category: "E-Commerce",
    year: "2025",
    description: "WordPress news magazine — ongoing management",
    longDescription:
      "A Kenyan news and media outlet built on WordPress with the digital-newspaper theme and Elementor Pro. I manage the full site: an 8-county mega-menu (Nyanza, Central, Coast, Eastern, Nairobi, North Eastern, Rift Valley, Western) plus a continental world desk, Rank Math SEO, Google AdSense monetization via Site Kit, GTranslate multilingual support, and user-submitted posts. Hosted with Novahost Kenya, serving readers across Kenya daily.",
    stack: ["WordPress", "Elementor Pro", "Rank Math SEO", "AdSense", "GTranslate"],
    link: "https://theeyeswatchmedia.co.ke/",
    linkLabel: "Visit Site",
    repo: "theeyeswatchmedia.co.ke",
    featured: true,
  },
  {
    id: "doxtempo",
    index: "09",
    title: "DoxTempo",
    category: "Web Dev",
    year: "2025",
    description: "Custom React portfolio with live styleguide",
    longDescription:
      "A custom React 18 photography portfolio for a Nakuru Kabarak studio — built with no build step, transpiling JSX in-browser via Babel Standalone with a hand-rolled hash router. The standout feature is a live Tweaks Panel that lets visitors switch between 3 palettes, 4 accent colors, 3 typography pairs, and 3 layout densities — the portfolio doubles as an interactive styleguide. Pricing in KSh, journal entries forward-dated to 2026.",
    stack: ["React 18", "Babel Standalone", "CSS Custom Properties", "Hash Router"],
    link: "https://doxtempo.netlify.app",
    linkLabel: "Visit Site",
    repo: "doxtempo.netlify.app",
  },
  {
    id: "jura",
    index: "10",
    title: "Jura Photography & Studios",
    category: "Web Dev",
    year: "2024",
    description: "Vite + React SPA for a commercial studio",
    longDescription:
      "A Vite + React + React Router single-page application for a Ruiru/Westlands commercial photography studio serving brands, events, and architectural clients. Cinematic dark-mode default (#0B0B0D with amber #F5A623 accents), Cormorant Garamond + Inter + DM Serif Display typography, hide-on-scroll navbar, toggleable light theme, and an image carousel. Footer credit: 'Site by Eugine'.",
    stack: ["Vite", "React", "React Router", "Cormorant Garamond", "Inter"],
    link: "https://juraphotography.netlify.app",
    linkLabel: "Visit Site",
    repo: "juraphotography.netlify.app",
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  type: string;
  description: string;
  location: string;
};

export const experiences: ExperienceItem[] = [
  {
    role: "Data Analyst",
    org: "Freelance",
    period: "2023 — Present",
    type: "Self-employed",
    location: "Kenya & Remote Clients",
    description:
      "Design and deliver data analysis engagements for clients across Kenya and beyond — building Python data pipelines, running statistical analysis in SPSS & STATA, writing SQL against messy production databases, and producing structured Excel workbooks and dashboards that drive real business decisions. End-to-end from scoping through delivery.",
  },
  {
    role: "IT Support Specialist",
    org: "Kenya Airports Authority (KAA)",
    period: "May 2025 — Jul 2025",
    type: "Internship",
    location: "Nairobi, Kenya",
    description:
      "Delivered Level I & II ICT support across critical airport systems (FIDS, AODB, Q-Pulse, ERP/SAP, VPN) for hundreds of daily users. Managed system access, asset inventory, network troubleshooting, staff training, and technical documentation.",
  },
  {
    role: "Web Developer & Digital Consultant",
    org: "Freelance",
    period: "2023 — Present",
    type: "Self-employed",
    location: "Kenya & UK Clients",
    description:
      "Designed and delivered live websites across WordPress, Shopify, and custom HTML/CSS/JS — including a full Shopify e-commerce build for a UK skincare brand and ongoing WordPress maintenance for a Kenyan media outlet. End-to-end client management from scoping through delivery.",
  },
  {
    role: "IT Assistant",
    org: "Hospital ICT Department",
    period: "Jul 2024 — Aug 2024",
    type: "Attachment",
    location: "Kenya",
    description:
      "Provided first-level technical support across a multi-department healthcare facility. Installed LAN infrastructure, configured hospital management systems, managed ICT asset inventory, and enforced cybersecurity and data protection policies.",
  },
];

export type EducationItem = {
  qualification: string;
  institution: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    qualification: "BSc Computer Science",
    institution: "Chuka University",
    period: "2022 — 2026",
    detail:
      "Core coursework: Data Structures & Algorithms, Computer Networks (TCP/IP, DNS), Operating Systems, Database Systems (MySQL), Software Engineering, OOP, Cybersecurity Fundamentals, Logic & Mathematical Foundations. Final-year project: Smart Ranch — a Flutter mobile app for livestock management.",
  },
  {
    qualification: "Data Science (13-Month Programme)",
    institution: "ALX Africa",
    period: "2025 — 2026",
    detail:
      "Intensive certification covering data analytics, machine learning foundations, Python programming, AI systems, and applied data science workflows. A year-long deep dive into building production-grade data products.",
  },
  {
    qualification: "Data Analytics (6-Month Programme)",
    institution: "ALX Africa",
    period: "2025",
    detail:
      "Focused certification in modern data analytics — data wrangling, exploratory analysis, visualization, SQL, and storytelling with data for business stakeholders.",
  },
  {
    qualification: "Python Programming (8-Week Training)",
    institution: "ALX Africa",
    period: "2025",
    detail:
      "Structured Python training covering the language fundamentals, standard library, and idiomatic patterns used across data, automation, and web work.",
  },
  {
    qualification:
      "ACS, Intercom, Electrical Fence & Gate Automation (HIKVISION Spark Program)",
    institution:
      "Hangzhou HIKVISION Digital Technology Co. Ltd. — Africa BU",
    period: "2025",
    detail:
      "Hands-on HIKVISION-certified training in access control systems (ACS), intercom systems, and electrical fence & gate automation — covering installation, configuration, and integration of physical security infrastructure.",
  },
  {
    qualification: "Professional Foundations — Leadership & Communication",
    institution: "ALX Africa",
    period: "2023 — 2024",
    detail:
      "Certification in professional soft skills: leadership, communication, teamwork, accountability, time management, and professional development — equivalent to a structured workplace readiness programme.",
  },
  {
    qualification: "SPSS & STATA Statistical Packages",
    institution: "Kesap Research Centre",
    period: "March 2024",
    detail:
      "Hands-on training in SPSS and STATA — data entry, descriptive statistics, regression analysis, hypothesis testing, and research data management.",
  },
];

export const marqueeTech = [
  "Python", "TypeScript", "React", "Next.js", "PyTorch", "LangChain", "OpenCV",
  "Reinforcement Learning", "faster-whisper", "WordPress", "Shopify", "Liquid",
  "Node.js", "NestJS", "Angular", "Flutter", "Dart", "Java", "JavaFX", "FastAPI",
  "scikit-learn", "Pandas", "SQL", "MySQL", "SQLite", "Streamlit", "Gradio",
  "Figma", "Canva", "TCP/IP", "LAN/WAN", "ERP/SAP", "FIDS", "AODB", "SPSS",
  "STATA", "Excel", "Git", "GitHub", "Docker", "ffmpeg", "pyannote",
];

export const socials = [
  { label: "GitHub", handle: "@YM1587", url: "https://github.com/YM1587" },
  {
    label: "LinkedIn",
    handle: "in/eugine-onyango",
    url: "https://www.linkedin.com/in/eugine-onyango-765766261/",
  },
  { label: "X / Twitter", handle: "@eugine_ogutu", url: "https://x.com/eugine_ogutu" },
  {
    label: "Instagram",
    handle: "@ogutueugine",
    url: "https://www.instagram.com/ogutueugine/",
  },
];

export const contact = {
  email: "eugineogutu004@gmail.com",
  phone: "+254 111 359 327",
  phoneHref: "tel:+254111359327",
  formspreeEndpoint: "https://formspree.io/f/mqeojgyr",
  cvUrl: "https://portfolio-6uhr.onrender.com/CV/Eugine_Onyango_CV.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
