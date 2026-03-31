import { mockStore } from "../data/mockStore.js";
import { cancelOrder, checkoutOrder, listOrders, returnOrder } from "../services/orderService.js";
import { ok } from "../utils/http.js";

export async function getOrders(req, res) {
  return ok(res, await listOrders(req.demoUser.id));
}

export async function checkout(req, res) {
  return ok(res, await checkoutOrder(req.demoUser.id, req.body));
}

export async function cancel(req, res) {
  return ok(res, await cancelOrder(req.demoUser.id, req.params.orderId));
}

export async function requestReturn(req, res) {
  return ok(res, await returnOrder(req.demoUser.id, req.params.orderId));
}

export function getCoupons(_req, res) {
  return ok(res, mockStore.listCoupons());
}

