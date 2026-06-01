import { Router } from "express";
import jwt from "jsonwebtoken";
import { upload } from "../middleware/uploadMiddleware.js";

const router = Router();

const jobs = [
  { _id: "react-developer", title: "React Developer", category: "Engineering", experience: "2-5 years", salary: "6-14 LPA", skills: ["React", "Tailwind", "APIs"], location: "Remote / India", employmentType: "Full-time", workMode: "Remote", isActive: true },
  { _id: "node-developer", title: "Node.js Developer", category: "Engineering", experience: "2-6 years", salary: "7-16 LPA", skills: ["Node", "MongoDB", "JWT"], location: "Hybrid", employmentType: "Full-time", workMode: "Hybrid", isActive: true },
  { _id: "ai-engineer", title: "AI Engineer", category: "AI", experience: "2-6 years", salary: "10-24 LPA", skills: ["LLMs", "Python", "RAG"], location: "Remote", employmentType: "Full-time", workMode: "Remote", isActive: true }
];

const applicants = [];
const contacts = [];
const subscribers = [];

function token() {
  return jwt.sign({ id: "local-admin", role: "admin" }, process.env.JWT_SECRET || "local-dev-secret", { expiresIn: "7d" });
}

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    return res.json({ token: token(), user: { id: "local-admin", name: "Local Admin", email, role: "admin" } });
  }
  res.status(400).json({ message: "Email and password are required" });
});

router.get("/admin/stats", (_req, res) => {
  res.json({ jobs: jobs.length, applicants: applicants.length, contacts: contacts.length, blogs: 4, projects: 6 });
});

router.get("/jobs", (_req, res) => res.json(jobs));
router.post("/jobs", (req, res) => {
  const job = { _id: req.body.title?.toLowerCase().replace(/\s+/g, "-") || `job-${Date.now()}`, ...req.body, isActive: true };
  jobs.unshift(job);
  res.status(201).json(job);
});
router.put("/jobs/:id", (req, res) => {
  const index = jobs.findIndex((job) => job._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Job not found" });
  jobs[index] = { ...jobs[index], ...req.body };
  res.json(jobs[index]);
});
router.delete("/jobs/:id", (req, res) => {
  const index = jobs.findIndex((job) => job._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Job not found" });
  jobs.splice(index, 1);
  res.json({ message: "Job deleted" });
});

router.post("/applicants/apply/:jobId", upload.fields([{ name: "resume", maxCount: 1 }, { name: "coverLetterFile", maxCount: 1 }]), (req, res) => {
  const applicant = {
    _id: `applicant-${Date.now()}`,
    jobTitle: req.params.jobId,
    ...req.body,
    resume: req.files?.resume?.[0]?.originalname,
    coverLetterFile: req.files?.coverLetterFile?.[0]?.originalname,
    status: "new",
    createdAt: new Date().toISOString()
  };
  applicants.unshift(applicant);
  res.status(201).json(applicant);
});
router.get("/applicants", (_req, res) => res.json(applicants));

router.get("/blogs", (_req, res) => res.json([]));
router.get("/services", (_req, res) => res.json([]));
router.get("/portfolio", (_req, res) => res.json([]));
router.get("/testimonials", (_req, res) => res.json([]));

router.post("/contacts", (req, res) => {
  const contact = { _id: `contact-${Date.now()}`, ...req.body, status: "new", createdAt: new Date().toISOString() };
  contacts.unshift(contact);
  res.status(201).json(contact);
});
router.get("/contacts", (_req, res) => res.json(contacts));

router.post("/newsletter", (req, res) => {
  const subscriber = { _id: `subscriber-${Date.now()}`, ...req.body, createdAt: new Date().toISOString() };
  subscribers.unshift(subscriber);
  res.status(201).json(subscriber);
});

export default router;
