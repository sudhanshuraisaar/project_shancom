import { Router } from "express";
import { createContact, subscribe } from "../controllers/contactController.js";
import { crudController } from "../controllers/crudController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import Contact from "../models/Contact.js";

const router = Router();
const crud = crudController(Contact);
router.post("/", createContact);
router.post("/subscribe", subscribe);
router.get("/", protect, authorize("admin", "hr"), crud.list);
router.put("/:id", protect, authorize("admin", "hr"), crud.update);
router.delete("/:id", protect, authorize("admin"), crud.remove);
export default router;
