require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const analyticsRoutes = require("./routes/analytics");
const songRoutes = require("./routes/songs");

const app = express();

// ==========================
// MIDDLEWARE
// ==========================
app.use(express.json());

// ==========================
// RATE LIMITER
// ==========================
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10,
  message: "Too many requests, please try again later.",
});

app.use(limiter);

// ==========================
// ROUTES
// ==========================
app.use("/api/auth", authRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api", songRoutes);

app.get("/", (req, res) => {
  res.send("BeatHub Backend is Live 🚀");
});
// ==========================
// DATABASE CONNECTION
// ==========================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// ==========================
// SERVER START
// ==========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});