import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { attachDemoUser } from "./middleware/demoUser.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import catalogRoutes from "./routes/catalogRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

app.use(
  cors({
    origin: env.frontendOrigin,
    credentials: true
  })
);
app.use(express.json());
app.use(attachDemoUser);

app.get("/health", (_req, res) => {
  res.json({ success: true, status: "ok", mode: env.databaseUrl ? "database" : "mock-store" });
});

app.use("/api/catalog", catalogRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ success: false, message: error.message || "Unexpected server error" });
});

export default app;
