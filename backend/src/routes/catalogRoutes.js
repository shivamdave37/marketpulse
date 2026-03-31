import { Router } from "express";
import { getCategories, getProduct, getProducts } from "../controllers/catalogController.js";

const router = Router();

router.get("/products", getProducts);
router.get("/products/:productId", getProduct);
router.get("/categories", getCategories);

export default router;

