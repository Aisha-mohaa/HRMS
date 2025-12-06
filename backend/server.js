const mongoose = require("mongoose");
const express = require("express");
const app = express();
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

// ENV Variables
const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;

// Security Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: "10kb" }));

// Rate limiting (100 request / 15 min)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests, try again later.",
  })
);

// Routes
const authRoute = require("./routes/authRouter");
app.use("/api/auth", authRoute);

// Database Connection
mongoose
  .connect(DB_URL)
  .then(() => console.log("✅ success connection"))
  .catch((err) => console.log("❌ mongoose connection err", err));

// Run Server
app.listen(PORT, () =>
  console.log(` Server is running on port ${PORT}`)
);
