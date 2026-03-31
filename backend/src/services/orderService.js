import { pool, withTransaction } from "../config/db.js";
import { mockStore } from "../data/mockStore.js";

export async function listOrders(userId) {
  if (!pool) {
    return mockStore.getOrders(userId);
  }

  const { rows } = await pool.query(
    `SELECT o.*, p.status AS payment_status
     FROM orders o
     LEFT JOIN payments p ON p.order_id = o.id AND p.order_created_at = o.created_at
     WHERE o.user_id = $1
     ORDER BY o.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function checkoutOrder(userId, payload) {
  if (!pool) {
    return mockStore.checkout(userId, payload);
  }

  return withTransaction(async (client) => {
    const cartResult = await client.query(
      `SELECT ci.product_id, ci.quantity, p.name, p.price, p.stock
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = $1
       FOR UPDATE OF p`,
      [userId]
    );

    if (!cartResult.rowCount) {
      throw new Error("Cart is empty");
    }

    for (const item of cartResult.rows) {
      if (item.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${item.name}`);
      }
    }

    const subtotal = cartResult.rows.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const shippingFee = subtotal >= 5000 ? 0 : 149;
    const total = subtotal + shippingFee;

    const orderResult = await client.query(
      `INSERT INTO orders (user_id, status, shipping_fee, coupon_code, total_amount)
       VALUES ($1, 'Placed', $2, $3, $4)
       RETURNING *`,
      [userId, shippingFee, payload.couponCode || null, total]
    );

    const order = orderResult.rows[0];

    for (const item of cartResult.rows) {
      await client.query(
        `INSERT INTO order_items (order_id, order_created_at, product_id, quantity, unit_price)
         VALUES ($1, $2, $3, $4, $5)`,
        [order.id, order.created_at, item.product_id, item.quantity, item.price]
      );
      await client.query("UPDATE products SET stock = stock - $1 WHERE id = $2", [item.quantity, item.product_id]);
    }

    await client.query(
      `INSERT INTO payments (order_id, order_created_at, payment_method, status, amount)
       VALUES ($1, $2, $3, 'Paid', $4)`,
      [order.id, order.created_at, payload.paymentMethod || "UPI", total]
    );

    await client.query("DELETE FROM cart_items WHERE user_id = $1", [userId]);
    return order;
  });
}

export async function cancelOrder(userId, orderId) {
  if (!pool) {
    return mockStore.updateOrderStatus(userId, orderId, "Cancelled");
  }
  const { rows } = await pool.query(
    "UPDATE orders SET status = 'Cancelled' WHERE user_id = $1 AND id = $2 RETURNING *",
    [userId, orderId]
  );
  return rows[0];
}

export async function returnOrder(userId, orderId) {
  if (!pool) {
    return mockStore.updateOrderStatus(userId, orderId, "Return Requested");
  }
  const { rows } = await pool.query(
    "UPDATE orders SET status = 'Return Requested' WHERE user_id = $1 AND id = $2 RETURNING *",
    [userId, orderId]
  );
  return rows[0];
}
