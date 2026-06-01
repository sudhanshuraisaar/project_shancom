import { Router } from "express";
import { applyForJob, downloadResume, listApplicants } from "../controllers/applicantController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = Router();
router.post("/apply/:jobId", upload.fields([{ name: "resume", maxCount: 1 }, { name: "coverLetterFile", maxCount: 1 }]), applyForJob);
router.get("/", protect, authorize("admin", "hr"), listApplicants);
router.get("/:id/resume", protect, authorize("admin", "hr"), downloadResume);
export default router;
