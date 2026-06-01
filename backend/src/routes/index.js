import { Router } from "express";
import adminRoutes from "./adminRoutes.js";
import applicantRoutes from "./applicantRoutes.js";
import authRoutes from "./authRoutes.js";
import blogRoutes from "./blogRoutes.js";
import contactRoutes from "./contactRoutes.js";
import jobRoutes from "./jobRoutes.js";
import memoryRoutes from "./memoryRoutes.js";
import newsletterRoutes from "./newsletterRoutes.js";
import portfolioRoutes from "./portfolioRoutes.js";
import serviceRoutes from "./serviceRoutes.js";
import testimonialRoutes from "./testimonialRoutes.js";

const router = Router();

if (process.env.MOCK_DB === "true") {
  router.use("/", memoryRoutes);
} else {
  router.use("/auth", authRoutes);
  router.use("/admin", adminRoutes);
  router.use("/jobs", jobRoutes);
  router.use("/applicants", applicantRoutes);
  router.use("/blogs", blogRoutes);
  router.use("/services", serviceRoutes);
  router.use("/portfolio", portfolioRoutes);
  router.use("/testimonials", testimonialRoutes);
  router.use("/contacts", contactRoutes);
  router.use("/newsletter", newsletterRoutes);
}

export default router;
