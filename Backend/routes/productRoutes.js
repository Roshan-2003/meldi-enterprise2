
const express = require("express");

const router = express.Router();

const {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
} = require("../controllers/productController");

const imageUpload = require("../config/multer");

router.get("/", getProducts);

router.get("/:id", getProductById);

router.delete("/:id", deleteProduct);

router.post(
  "/",
  imageUpload.array("images", 8),
  createProduct
);

module.exports = router;
