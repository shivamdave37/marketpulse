import { Router } from "express";
import {
  addMyAddress,
  getMe,
  getMyAddresses,
  getMyCart,
  getMyWishlist,
  removeMyAddress,
  toggleMyWishlist,
  updateMyCart
} from "../controllers/customerController.js";

const router = Router();

router.get("/me", getMe);
router.get("/addresses", getMyAddresses);
router.post("/addresses", addMyAddress);
router.delete("/addresses/:addressId", removeMyAddress);
router.get("/wishlist", getMyWishlist);
router.post("/wishlist/toggle", toggleMyWishlist);
router.get("/cart", getMyCart);
router.put("/cart", updateMyCart);

export default router;

