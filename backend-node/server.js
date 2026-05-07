require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { sequelize } = require("./models");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || "*", credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Health
app.get("/", (req, res) => res.json({ ok: true, service: "MediVault API" }));
app.get("/health", (req, res) => res.json({ status: "healthy" }));

// All routes are mounted under /api to match the React frontend convention
app.use("/api", require("./routes"));

app.use(errorHandler);

const PORT = Number(process.env.PORT) || 8001;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✓ MySQL connected");
    // Use { alter: true } in dev to keep schema in sync; in prod use migrations.
    await sequelize.sync({ alter: process.env.NODE_ENV !== "production" });
    console.log("✓ Models synced");
    app.listen(PORT, "0.0.0.0", () => console.log(`✓ MediVault API listening on :${PORT}`));
  } catch (err) {
    console.error("✗ Startup failed:", err);
    process.exit(1);
  }
})();
