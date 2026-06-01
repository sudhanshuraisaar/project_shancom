import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  CloudCog,
  Code2,
  Database,
  Figma,
  GraduationCap,
  LineChart,
  LockKeyhole,
  MonitorSmartphone,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  Zap
} from "lucide-react";

export const navLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Portfolio", "/portfolio"],
  ["Careers", "/careers"],
  ["Blog", "/blog"],
  ["Contact", "/contact"]
];

export const services = [
  { title: "Web Development", icon: Code2, desc: "High-performance React, Next-style, and enterprise web platforms with polished product UX.", tags: ["React", "Vite", "Node"] },
  { title: "Mobile Apps", icon: MonitorSmartphone, desc: "Cross-platform mobile experiences for customers, workforces, and SaaS products.", tags: ["React Native", "APIs", "Analytics"] },
  { title: "AI/ML Solutions", icon: BrainCircuit, desc: "LLM workflows, AI agents, prediction systems, and automation layers for business teams.", tags: ["LLMs", "RAG", "Python"] },
  { title: "SaaS Development", icon: Rocket, desc: "Multi-tenant SaaS architecture with billing, admin tools, analytics, and integrations.", tags: ["MERN", "RBAC", "Stripe"] },
  { title: "Cloud Solutions", icon: CloudCog, desc: "Secure cloud-native deployments, serverless systems, and observability foundations.", tags: ["AWS", "Docker", "CI/CD"] },
  { title: "DevOps", icon: ServerCog, desc: "Release automation, containerization, monitoring, and resilient production operations.", tags: ["GitHub Actions", "K8s", "Logs"] },
  { title: "UI/UX Design", icon: Figma, desc: "Research-led interfaces, design systems, prototypes, and conversion-focused product flows.", tags: ["Figma", "Design Systems", "UX"] },
  { title: "API Development", icon: Workflow, desc: "Scalable REST APIs, integrations, webhooks, and clean service contracts.", tags: ["Express", "GraphQL", "Webhooks"] },
  { title: "Enterprise Software", icon: BriefcaseBusiness, desc: "ERP, CRM, HRMS, and operations platforms tailored to complex business workflows.", tags: ["ERP", "CRM", "Dashboards"] },
  { title: "AI Agent Systems", icon: Bot, desc: "Task-specific agents that search, reason, draft, route, and execute team workflows.", tags: ["Agents", "Tools", "Automation"] },
  { title: "Data Analytics", icon: LineChart, desc: "Decision dashboards, pipelines, metrics layers, and forecasting systems.", tags: ["BI", "ETL", "MLOps"] },
  { title: "Cybersecurity", icon: ShieldCheck, desc: "Security reviews, auth hardening, compliance readiness, and risk-aware engineering.", tags: ["JWT", "Audits", "OWASP"] }
];

export const products = [
  { name: "ShanCRM", category: "Enterprise", price: "From $799/mo", desc: "AI-assisted CRM with lead scoring, workflow automation, and revenue dashboards." },
  { name: "PulseOps", category: "SaaS", price: "From $1,200/mo", desc: "Operations command center for tickets, field teams, inventory, and service SLAs." },
  { name: "AgentFlow", category: "AI Platform", price: "Custom", desc: "Build, monitor, and deploy internal AI agents with approvals and audit trails." },
  { name: "HireGrid", category: "HR Tech", price: "From $499/mo", desc: "Recruiting portal with assessments, applicant tracking, and offer workflows." }
];

export const portfolio = [
  { title: "FinEdge Banking OS", category: "FinTech", stack: ["React", "Node", "MongoDB"], result: "42% faster onboarding", image: "ledger" },
  { title: "CarePilot AI Triage", category: "Healthcare", stack: ["Python", "LLM", "Cloud"], result: "18k monthly cases automated", image: "care" },
  { title: "LearnLoop LMS", category: "EdTech", stack: ["MERN", "WebRTC", "Analytics"], result: "3.4x engagement lift", image: "learn" },
  { title: "RouteNova Logistics", category: "Logistics", stack: ["Maps", "Node", "DevOps"], result: "27% delivery cost reduction", image: "route" },
  { title: "RetailIQ Commerce", category: "Retail", stack: ["React", "AI Search", "Cloud"], result: "31% better conversions", image: "retail" },
  { title: "CoreSuite ERP", category: "Enterprise", stack: ["MERN", "RBAC", "BI"], result: "9 departments unified", image: "core" }
];

export const jobs = [
  { title: "React Developer", type: "Full-time", exp: "2-5 years", salary: "6-14 LPA", location: "Remote / India", skills: ["React", "Tailwind", "APIs"], mode: "Remote" },
  { title: "Node.js Developer", type: "Full-time", exp: "2-6 years", salary: "7-16 LPA", location: "Hybrid", skills: ["Node", "MongoDB", "JWT"], mode: "Hybrid" },
  { title: "Full Stack Developer", type: "Full-time", exp: "3-7 years", salary: "10-22 LPA", location: "Remote", skills: ["MERN", "Cloud", "Testing"], mode: "Remote" },
  { title: "AI Engineer", type: "Full-time", exp: "2-6 years", salary: "10-24 LPA", location: "Remote", skills: ["LLMs", "Python", "RAG"], mode: "Remote" },
  { title: "ML Engineer", type: "Full-time", exp: "2-5 years", salary: "9-20 LPA", location: "Hybrid", skills: ["ML", "MLOps", "Data"], mode: "Hybrid" },
  { title: "UI/UX Designer", type: "Full-time", exp: "1-5 years", salary: "5-13 LPA", location: "Remote", skills: ["Figma", "UX", "Systems"], mode: "Remote" },
  { title: "DevOps Engineer", type: "Full-time", exp: "3-8 years", salary: "12-28 LPA", location: "Remote", skills: ["Docker", "CI/CD", "AWS"], mode: "Remote" },
  { title: "QA Engineer", type: "Full-time", exp: "1-5 years", salary: "5-12 LPA", location: "Hybrid", skills: ["Automation", "API", "Playwright"], mode: "Hybrid" },
  { title: "Python Developer", type: "Full-time", exp: "2-5 years", salary: "7-15 LPA", location: "Remote", skills: ["Python", "FastAPI", "Data"], mode: "Remote" },
  { title: "MERN Developer", type: "Full-time", exp: "1-4 years", salary: "6-14 LPA", location: "Remote", skills: ["Mongo", "Express", "React"], mode: "Remote" },
  { title: "Data Analyst", type: "Full-time", exp: "1-4 years", salary: "5-12 LPA", location: "Hybrid", skills: ["SQL", "BI", "Python"], mode: "Hybrid" }
];

export const internships = ["React Intern", "AI Intern", "ML Intern", "UI/UX Intern", "Python Intern", "Marketing Intern"];

export const techStack = [
  ["Frontend", "React", "Vite", "Tailwind", "Framer Motion"],
  ["Backend", "Node.js", "Express", "MongoDB", "Redis"],
  ["AI/ML", "LLMs", "RAG", "Python", "Vector DBs"],
  ["Cloud", "AWS", "Docker", "Kubernetes", "Cloudinary"],
  ["DevOps", "CI/CD", "Monitoring", "Testing", "Security"],
  ["Databases", "MongoDB", "PostgreSQL", "Elastic", "Firebase"]
];

export const process = [
  "Requirement gathering",
  "Product strategy",
  "UX and interface design",
  "Agile development",
  "QA and security testing",
  "Deployment and maintenance"
];

export const stats = [
  ["120+", "Projects Delivered"],
  ["48+", "Clients Served"],
  ["35+", "Product Engineers"],
  ["98%", "Client Success Rate"]
];

export const testimonials = [
  { name: "Aarav Mehta", role: "Founder, FinEdge", quote: "Shancom brought startup speed and enterprise discipline to a platform that had to be right from day one." },
  { name: "Nisha Rao", role: "COO, RouteNova", quote: "Their team understood operations deeply and turned a messy workflow into a polished product our teams love." },
  { name: "Daniel Kim", role: "VP Product, LearnLoop", quote: "The AI automation work was pragmatic, measurable, and integrated cleanly into our existing platform." }
];

export const blogPosts = [
  { title: "How AI Agents Are Changing Enterprise Software", category: "AI Agents", date: "May 12, 2026" },
  { title: "Building SaaS Platforms That Scale Beyond MVP", category: "SaaS", date: "April 28, 2026" },
  { title: "React Performance Patterns for Product Teams", category: "React", date: "April 14, 2026" },
  { title: "Cloud Deployment Checklist for Node.js APIs", category: "DevOps", date: "March 30, 2026" }
];

export const values = [
  { title: "Engineering clarity", icon: TestTube2, text: "We turn complex requirements into systems that are understandable, testable, and maintainable." },
  { title: "AI with purpose", icon: Sparkles, text: "Automation is designed around measurable business outcomes, not novelty." },
  { title: "Secure by default", icon: LockKeyhole, text: "Authentication, access, data handling, and operational controls are first-class work." },
  { title: "Speed with craft", icon: Zap, text: "Rapid delivery still deserves thoughtful architecture and a premium interface." },
  { title: "Learning culture", icon: GraduationCap, text: "Teams keep improving through reviews, experiments, and shared technical standards." },
  { title: "Data-informed", icon: Database, text: "Dashboards and analytics help clients see what is working and what needs attention." }
];
