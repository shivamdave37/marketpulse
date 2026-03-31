import { mockStore } from "../data/mockStore.js";
import { getCatalogProduct, listCatalog } from "../services/catalogService.js";
import { fail, ok } from "../utils/http.js";

export async function getProducts(req, res) {
  return ok(res, await listCatalog(req.query));
}

export async function getProduct(req, res) {
  const product = await getCatalogProduct(req.params.productId);
  if (!product) {
    return fail(res, 404, "Product not found");
  }
  return ok(res, product);
}

export function getCategories(_req, res) {
  return ok(res, mockStore.listCategories());
}

