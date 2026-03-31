import { pool } from "../config/db.js";
import { mockStore } from "../data/mockStore.js";

export async function getCustomerDashboard(userId) {
  if (!pool) {
    return {
      profile: mockStore.getUser(userId),
      addresses: mockStore.getAddresses(userId),
      wishlist: mockStore.getWishlist(userId),
      cart: mockStore.getCart(userId),
      orders: mockStore.getOrders(userId),
      coupons: mockStore.listCoupons()
    };
  }

  const [userResult, addressResult, wishlistResult, cartResult, orderResult] = await Promise.all([
    pool.query("SELECT id, full_name AS name, email FROM users WHERE id = $1", [userId]),
    pool.query("SELECT * FROM user_addresses WHERE user_id = $1 ORDER BY created_at DESC", [userId]),
    pool.query(
      `SELECT p.*
       FROM wishlist_items w
       JOIN products p ON p.id = w.product_id
       WHERE w.user_id = $1`,
      [userId]
    ),
    pool.query(
      `SELECT ci.product_id, ci.quantity, p.*, (ci.quantity * p.price) AS subtotal
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = $1`,
      [userId]
    ),
    pool.query("SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC", [userId])
  ]);

  return {
    profile: userResult.rows[0],
    addresses: addressResult.rows,
    wishlist: wishlistResult.rows,
    cart: cartResult.rows,
    orders: orderResult.rows,
    coupons: mockStore.listCoupons()
  };
}

export async function listAddresses(userId) {
  return pool
    ? (await pool.query("SELECT * FROM user_addresses WHERE user_id = $1 ORDER BY created_at DESC", [userId])).rows
    : mockStore.getAddresses(userId);
}

export async function createAddress(userId, payload) {
  if (!pool) {
    return mockStore.addAddress(userId, payload);
  }

  await pool.query(
    `INSERT INTO user_addresses (user_id, label, line1, line2, city, state, postal_code)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [userId, payload.label, payload.line1, payload.line2, payload.city, payload.state, payload.postalCode]
  );

  return listAddresses(userId);
}

export async function deleteAddress(userId, addressId) {
  if (!pool) {
    return mockStore.removeAddress(userId, addressId);
  }
  await pool.query("DELETE FROM user_addresses WHERE user_id = $1 AND id = $2", [userId, addressId]);
  return listAddresses(userId);
}

export async function getWishlist(userId) {
  if (!pool) {
    return mockStore.getWishlist(userId);
  }

  const { rows } = await pool.query(
    `SELECT p.*
     FROM wishlist_items w
     JOIN products p ON p.id = w.product_id
     WHERE w.user_id = $1`,
    [userId]
  );
  return rows;
}

export async function toggleWishlist(userId, productId) {
  if (!pool) {
    return mockStore.toggleWishlist(userId, productId);
  }

  const existing = await pool.query(
    "SELECT 1 FROM wishlist_items WHERE user_id = $1 AND product_id = $2",
    [userId, productId]
  );

  if (existing.rowCount) {
    await pool.query("DELETE FROM wishlist_items WHERE user_id = $1 AND product_id = $2", [userId, productId]);
  } else {
    await pool.query("INSERT INTO wishlist_items (user_id, product_id) VALUES ($1, $2)", [userId, productId]);
  }

  return getWishlist(userId);
}

export async function getCart(userId) {
  if (!pool) {
    return mockStore.getCart(userId);
  }

  const { rows } = await pool.query(
    `SELECT ci.product_id, ci.quantity, p.*, (ci.quantity * p.price) AS subtotal
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.user_id = $1`,
    [userId]
  );
  return rows;
}

export async function updateCart(userId, productId, quantity) {
  if (!pool) {
    return mockStore.updateCart(userId, productId, quantity);
  }

  if (quantity <= 0) {
    await pool.query("DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2", [userId, productId]);
  } else {
    await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET quantity = EXCLUDED.quantity, updated_at = NOW()`,
      [userId, productId, quantity]
    );
  }

  return getCart(userId);
}

