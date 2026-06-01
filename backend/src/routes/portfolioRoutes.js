import { Router } from "express";
import { crudController } from "../controllers/crudController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import Portfolio from "../models/Portfolio.js";

const router = Router();
const crud = crudController(Portfolio);
router.get("/", crud.list);
router.post("/", protect, authorize("admin", "editor"), crud.create);
router.put("/:id", protect, authorize("admin", "editor"), crud.update);
router.delete("/:id", protect, authorize("admin"), crud.remove);
export default router;
