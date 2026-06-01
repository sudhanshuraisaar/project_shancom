import { Router } from "express";
import { subscribe } from "../controllers/contactController.js";

const router = Router();
router.post("/", subscribe);
export default router;
