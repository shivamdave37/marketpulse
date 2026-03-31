import {
  addressesByUser,
  cartByUser,
  categories,
  coupons,
  demoUsers,
  ordersByUser,
  products,
  reviews,
  wishlistByUser
} from "./seedData.js";

const state = structuredClone({
  users: demoUsers,
  categories,
  products,
  reviews,
  coupons,
  addressesByUser,
  cartByUser,
  wishlistByUser,
  ordersByUser
});

function getProduct(productId) {
  return state.products.find((product) => product.id === productId);
}

function ensureUserBucket(bucket, userId) {
  if (!bucket[userId]) {
    bucket[userId] = [];
  }
  return bucket[userId];
}

export const mockStore = {
  state,
  getUser(userId) {
    return state.users.find((user) => user.id === userId) || state.users[0];
  },
  listCategories() {
    return state.categories;
  },
  listCoupons() {
    return state.coupons;
  },
  listProducts({ search = "", category = "", sort = "featured" }) {
    const keyword = search.trim().toLowerCase();
    let result = [...state.products];

    if (keyword) {
      result = result
        .map((product) => {
          const haystack = `${product.name} ${product.brand} ${product.description}`.toLowerCase();
          const score = haystack.includes(keyword) ? 3 : 0;
          const partialScore = keyword
            .split(/\s+/)
            .filter(Boolean)
            .reduce((sum, token) => sum + (haystack.includes(token) ? 1 : 0), 0);
          return { ...product, score: score + partialScore };
        })
        .filter((product) => product.score > 0)
        .sort((a, b) => b.score - a.score || b.rating - a.rating);
    }

    if (category) {
      const categoryIds = state.categories
        .filter((item) => item.id === category || item.parentId === category || item.slug === category)
        .map((item) => item.id);
      result = result.filter((product) => categoryIds.includes(product.categoryId));
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.discountPercentage - a.discountPercentage || b.rating - a.rating);
    }

    return result;
  },
  getProductById(productId) {
    const product = getProduct(productId);
    if (!product) {
      return null;
    }

    const related = state.products
      .filter((item) => item.categoryId === product.categoryId && item.id !== product.id)
      .slice(0, 3);

    return {
      ...product,
      reviews: state.reviews.filter((review) => review.productId === product.id),
      related
    };
  },
  getWishlist(userId) {
    return ensureUserBucket(state.wishlistByUser, userId).map(getProduct).filter(Boolean);
  },
  toggleWishlist(userId, productId) {
    const wishlist = ensureUserBucket(state.wishlistByUser, userId);
    const index = wishlist.indexOf(productId);
    if (index >= 0) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(productId);
    }
    return this.getWishlist(userId);
  },
  getCart(userId) {
    return ensureUserBucket(state.cartByUser, userId).map((item) => {
      const product = getProduct(item.productId);
      return {
        ...item,
        product,
        subtotal: product.price * item.quantity
      };
    });
  },
  updateCart(userId, productId, quantity) {
    const cart = ensureUserBucket(state.cartByUser, userId);
    const existing = cart.find((item) => item.productId === productId);

    if (quantity <= 0) {
      const index = cart.findIndex((item) => item.productId === productId);
      if (index >= 0) {
        cart.splice(index, 1);
      }
      return this.getCart(userId);
    }

    if (!existing) {
      cart.push({ productId, quantity });
    } else {
      existing.quantity = quantity;
    }
    return this.getCart(userId);
  },
  getAddresses(userId) {
    return ensureUserBucket(state.addressesByUser, userId);
  },
  addAddress(userId, payload) {
    const addresses = ensureUserBucket(state.addressesByUser, userId);
    const address = {
      id: `addr-${Date.now()}`,
      ...payload
    };
    addresses.unshift(address);
    return addresses;
  },
  removeAddress(userId, addressId) {
    const addresses = ensureUserBucket(state.addressesByUser, userId);
    const index = addresses.findIndex((address) => address.id === addressId);
    if (index >= 0) {
      addresses.splice(index, 1);
    }
    return addresses;
  },
  getOrders(userId) {
    return ensureUserBucket(state.ordersByUser, userId)
      .map((order) => ({
        ...order,
        items: order.items.map((item) => ({
          ...item,
          product: getProduct(item.productId)
        }))
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  checkout(userId, { addressId, couponCode, paymentMethod = "UPI" }) {
    const cart = ensureUserBucket(state.cartByUser, userId);
    const addresses = ensureUserBucket(state.addressesByUser, userId);
    if (!cart.length) {
      throw new Error("Cart is empty");
    }

    const address = addresses.find((item) => item.id === addressId) || addresses[0];
    if (!address) {
      throw new Error("Delivery address is required");
    }

    const items = cart.map((item) => {
      const product = getProduct(item.productId);
      if (!product || product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product?.name || item.productId}`);
      }
      product.stock -= item.quantity;
      return { productId: product.id, quantity: item.quantity, price: product.price };
    });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = subtotal >= 5000 ? 0 : 149;
    const coupon = state.coupons.find((item) => item.code === couponCode);
    const discount =
      coupon && subtotal >= coupon.minimumOrderValue
        ? coupon.type === "percentage"
          ? Math.round((subtotal * coupon.value) / 100)
          : coupon.value
        : 0;
    const total = Math.max(subtotal + shippingFee - discount, 0);

    const order = {
      id: `ord-${Date.now()}`,
      status: "Placed",
      createdAt: new Date().toISOString(),
      total,
      shippingFee,
      couponCode: coupon?.code || null,
      paymentStatus: "Paid",
      paymentMethod,
      address,
      items
    };

    ensureUserBucket(state.ordersByUser, userId).unshift(order);
    state.cartByUser[userId] = [];

    return order;
  },
  updateOrderStatus(userId, orderId, nextStatus) {
    const orders = ensureUserBucket(state.ordersByUser, userId);
    const order = orders.find((item) => item.id === orderId);
    if (!order) {
      throw new Error("Order not found");
    }
    order.status = nextStatus;
    return order;
  }
};
