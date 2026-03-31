import { Router } from "express";
import { getSalesSummary } from "../controllers/analyticsController.js";

const router = Router();

router.get("/sales-summary", getSalesSummary);

export default router;

