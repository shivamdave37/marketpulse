import { Router } from "express";
import { cancel, checkout, getCoupons, getOrders, requestReturn } from "../controllers/orderController.js";

const router = Router();

router.get("/", getOrders);
router.post("/checkout", checkout);
router.post("/:orderId/cancel", cancel);
router.post("/:orderId/return", requestReturn);
router.get("/coupons/list", getCoupons);

export default router;

