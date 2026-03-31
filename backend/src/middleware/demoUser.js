import { env } from "../config/env.js";
import { pool } from "../config/db.js";
import { mockStore } from "../data/mockStore.js";

export async function attachDemoUser(req, _res, next) {
  const demoKey = req.header(env.demoUserHeader) || mockStore.state.users[0].id;

  if (!pool) {
    req.demoUser = mockStore.getUser(demoKey);
    return next();
  }

  try {
    const result = await pool.query(
      "SELECT id, demo_key, full_name AS name, email FROM users WHERE demo_key = $1",
      [demoKey]
    );
    req.demoUser = result.rows[0] || { id: demoKey, demo_key: demoKey };
    return next();
  } catch (error) {
    return next(error);
  }
}
