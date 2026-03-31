const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";
const DEFAULT_USER = "user-alex";

async function request(path, options = {}, userId = DEFAULT_USER) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      "x-demo-user-id": userId,
      ...(options.headers || {})
    },
    ...options
  });

  const payload = await response.json();
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Request failed");
  }
  return payload.data;
}

export const api = {
  getHome(userId, search = "", category = "", sort = "featured") {
    const query = new URLSearchParams({ search, category, sort });
    return Promise.all([
      request(`/api/customers/me`, {}, userId),
      request(`/api/catalog/products?${query.toString()}`, {}, userId),
      request(`/api/catalog/categories`, {}, userId),
      request(`/api/orders/coupons/list`, {}, userId),
      request(`/api/analytics/sales-summary`, {}, userId)
    ]).then(([customer, products, categories, coupons, analytics]) => ({
      customer,
      products,
      categories,
      coupons,
      analytics
    }));
  },
  getProduct(userId, productId) {
    return request(`/api/catalog/products/${productId}`, {}, userId);
  },
  updateCart(userId, productId, quantity) {
    return request(
      "/api/customers/cart",
      { method: "PUT", body: JSON.stringify({ productId, quantity }) },
      userId
    );
  },
  toggleWishlist(userId, productId) {
    return request(
      "/api/customers/wishlist/toggle",
      { method: "POST", body: JSON.stringify({ productId }) },
      userId
    );
  },
  addAddress(userId, address) {
    return request("/api/customers/addresses", { method: "POST", body: JSON.stringify(address) }, userId);
  },
  deleteAddress(userId, addressId) {
    return request(`/api/customers/addresses/${addressId}`, { method: "DELETE" }, userId);
  },
  checkout(userId, payload) {
    return request("/api/orders/checkout", { method: "POST", body: JSON.stringify(payload) }, userId);
  },
  cancelOrder(userId, orderId) {
    return request(`/api/orders/${orderId}/cancel`, { method: "POST" }, userId);
  },
  returnOrder(userId, orderId) {
    return request(`/api/orders/${orderId}/return`, { method: "POST" }, userId);
  }
};
