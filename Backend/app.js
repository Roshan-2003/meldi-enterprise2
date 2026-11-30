
const express = require("express");
const cors = require("cors");
const path = require("node:path");

const productRoutes = require("./routes/productRoutes");
const inquiryRoutes = require("./routes/inquiryRoutes");

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Static image folder
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running.",
  });
});

// API Routes
app.use("/api/products", productRoutes);

app.use("/api/inquiries", inquiryRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// Error handler (including Multer errors)
app.use((error, req, res, next) => {
  console.error(error);

  if (error instanceof require("multer").MulterError) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(400).json({
    success: false,
    message: error.message || "Something went wrong.",
  });
});

module.exports = app;
