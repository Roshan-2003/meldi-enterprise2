
const crypto = require("node:crypto");

const Product = require("../models/productModel");
const {
  removeUploadedFiles,
  removeProductImages,
} = require("../utils/fileUtils");

// GET ALL PRODUCTS
const getProducts = (req, res) => {
  try {
    const products = Product.getAllProducts();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    return res.status(500).json({
      message: "Unable to fetch products.",
    });
  }
};

// GET SINGLE PRODUCT
const getProductById = (req, res) => {
  try {
    const product = Product.getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    return res.status(200).json({ product });
  } catch (error) {
    console.error("Get product error:", error);

    return res.status(500).json({
      message: "Unable to fetch product.",
    });
  }
};

// DELETE PRODUCT
const deleteProduct = (req, res) => {
  try {
    const product = Product.deleteProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    removeProductImages(product.images);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
      product,
    });
  } catch (error) {
    console.error("Delete product error:", error);

    return res.status(500).json({
      message: "Unable to delete the product. Please try again.",
    });
  }
};

// CREATE PRODUCT
const createProduct = (req, res) => {
  try {
    const body = req.body || {};

    const { name, sku, categoryName, description } = body;

    const missingFields = [
      "name",
      "sku",
      "categoryName",
      "description",
    ].filter(
      (field) =>
        typeof body[field] !== "string" ||
        !body[field].trim()
    );

    if (missingFields.length > 0) {
      removeUploadedFiles(req.files);

      return res.status(400).json({
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    const minOrderQty = Number(body.minOrderQty || 1);

    if (!Number.isFinite(minOrderQty) || minOrderQty < 1) {
      removeUploadedFiles(req.files);

      return res.status(400).json({
        message: "Minimum order quantity must be at least 1.",
      });
    }

    const products = Product.getAllProducts();

    const duplicateSKU = products.some(
      (product) =>
        product.sku?.toLowerCase() === sku.trim().toLowerCase()
    );

    if (duplicateSKU) {
      removeUploadedFiles(req.files);

      return res.status(409).json({
        message: "A product with this SKU already exists.",
      });
    }

    const categorySlug =
      typeof body.categorySlug === "string" &&
      body.categorySlug.trim()
        ? body.categorySlug.trim()
        : categoryName
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const imageUrls = Array.isArray(body.images)
      ? body.images
          .filter((url) => typeof url === "string" && url.trim())
          .map((url) => url.trim())
      : [];

    const image =
      typeof body.image === "string"
        ? body.image.trim()
        : "";

    const uploadedImages = (req.files || []).map(
      (file) => `/uploads/${file.filename}`
    );

    const product = {
      _id: `prod-${crypto.randomUUID()}`,
      sku: sku.trim(),
      name: name.trim(),

      category: {
        name: categoryName.trim(),
        slug: categorySlug,
      },

      description: description.trim(),

      unit:
        typeof body.unit === "string" && body.unit.trim()
          ? body.unit.trim()
          : "Units",

      minOrderQty,
      inStock: true,

      images: [
        ...(image ? [image] : []),
        ...imageUrls,
        ...uploadedImages,
      ],

      features: [],
      specifications: [],
    };

    const savedProduct = Product.createProduct(product);

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      product: savedProduct,
    });
  } catch (error) {
    console.error("Create product error:", error);

    removeUploadedFiles(req.files);

    return res.status(500).json({
      message: "Unable to save the product. Please try again.",
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
};
