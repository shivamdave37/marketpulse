import { mockStore } from "../data/mockStore.js";
import { ok } from "../utils/http.js";

export function getSalesSummary(_req, res) {
  const summary = mockStore.state.categories
    .filter((category) => !category.parentId)
    .map((category) => {
      const categoryIds = mockStore.state.categories
        .filter((item) => item.id === category.id || item.parentId === category.id)
        .map((item) => item.id);
      const grossSales = Object.values(mockStore.state.ordersByUser)
        .flat()
        .flatMap((order) => order.items)
        .filter((item) => {
          const product = mockStore.state.products.find((entry) => entry.id === item.productId);
          return product && categoryIds.includes(product.categoryId);
        })
        .reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { category: category.name, grossSales };
    });

  return ok(res, summary);
}

