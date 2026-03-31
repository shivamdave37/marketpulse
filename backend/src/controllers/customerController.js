import {
  createAddress,
  deleteAddress,
  getCart,
  getCustomerDashboard,
  getWishlist,
  listAddresses,
  toggleWishlist,
  updateCart
} from "../services/customerService.js";
import { ok } from "../utils/http.js";

export async function getMe(req, res) {
  return ok(res, await getCustomerDashboard(req.demoUser.id));
}

export async function getMyAddresses(req, res) {
  return ok(res, await listAddresses(req.demoUser.id));
}

export async function addMyAddress(req, res) {
  return ok(res, await createAddress(req.demoUser.id, req.body));
}

export async function removeMyAddress(req, res) {
  return ok(res, await deleteAddress(req.demoUser.id, req.params.addressId));
}

export async function getMyWishlist(req, res) {
  return ok(res, await getWishlist(req.demoUser.id));
}

export async function toggleMyWishlist(req, res) {
  return ok(res, await toggleWishlist(req.demoUser.id, req.body.productId));
}

export async function getMyCart(req, res) {
  return ok(res, await getCart(req.demoUser.id));
}

export async function updateMyCart(req, res) {
  return ok(res, await updateCart(req.demoUser.id, req.body.productId, Number(req.body.quantity)));
}

