import { Router } from "express";
import { createJob, deleteJob, listJobs, updateJob } from "../controllers/jobController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();
router.get("/", listJobs);
router.post("/", protect, authorize("admin", "hr"), createJob);
router.put("/:id", protect, authorize("admin", "hr"), updateJob);
router.delete("/:id", protect, authorize("admin"), deleteJob);
export default router;
