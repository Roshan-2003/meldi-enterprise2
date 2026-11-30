
import { useCallback, useEffect, useState } from "react";
import {
  CATEGORIES,
  EMPTY_PRODUCT,
} from "../constants/productConstants";

import { request } from "../services/api";

import {
  createImagePreview,
  MAX_IMAGE_SIZE,
  MAX_PRODUCT_IMAGES,
  SUPPORTED_IMAGE_TYPES,
} from "../utils/imageUtils";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deletingProductId, setDeletingProductId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [imageFiles, setImageFiles] = useState([]);
  const [imageSelectionError, setImageSelectionError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      const data = await request("/products");

      setProducts(
        Array.isArray(data.products) ? data.products : []
      );

      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const visibleProducts =
    categoryFilter === "all"
      ? products
      : products.filter(
          (product) =>
            product.category?.slug === categoryFilter
        );

  const handleProductChange = (event) => {
    const { name, value } = event.target;

    if (name === "categoryName") {
      const selectedCategory = CATEGORIES.find(
        (category) => category.name === value
      );

      setForm((current) => ({
        ...current,
        categoryName: value,
        categorySlug: selectedCategory?.slug || "",
      }));
    } else {
      setForm((current) => ({
        ...current,
        [name]: value,
      }));
    }

    setMessage("");
  };

  const handleImageSelection = async (event) => {
    const files = Array.from(event.currentTarget.files || []);

    event.currentTarget.value = "";
    setImageSelectionError("");

    const remainingSlots = MAX_PRODUCT_IMAGES - imageFiles.length;

    const validFiles = files.filter(
      (file) =>
        SUPPORTED_IMAGE_TYPES.includes(file.type) &&
        file.size <= MAX_IMAGE_SIZE
    );

    if (validFiles.length !== files.length) {
      setImageSelectionError(
        "Choose JPG, PNG, WEBP, or GIF images up to 5 MB each."
      );
    }

    if (files.length > remainingSlots) {
      setImageSelectionError(
        "A product can have up to 8 uploaded photos."
      );
    }

    try {
      const selectedFiles = validFiles.slice(
        0,
        Math.max(remainingSlots, 0)
      );

      const previews = await Promise.all(
        selectedFiles.map((file, index) =>
          createImagePreview(file, index)
        )
      );

      setImageFiles((current) => [
        ...current,
        ...previews,
      ]);
    } catch (err) {
      setImageSelectionError(err.message);
    }
  };

  const removeSelectedImage = (imageId) => {
    setImageFiles((current) =>
      current.filter((image) => image.id !== imageId)
    );
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const body = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        body.append(key, value);
      });

      imageFiles.forEach(({ file }) => {
        body.append("images", file);
      });

      const data = await request("/products", {
        method: "POST",
        body,
      });

      setProducts((current) => [
        data.product,
        ...current,
      ]);

      setMessage(
        `${data.product.name} was added to the catalog.`
      );

      setForm(EMPTY_PRODUCT);
      setImageFiles([]);
      setImageSelectionError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleProductDelete = async (product) => {
    if (
      !window.confirm(
        `Delete "${product.name}" from the catalog?`
      )
    ) {
      return;
    }

    setDeletingProductId(product._id);
    setDeleteError("");

    try {
      await request(
        `/products/${encodeURIComponent(product._id)}`,
        { method: "DELETE" }
      );

      setProducts((current) =>
        current.filter((item) => item._id !== product._id)
      );
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingProductId(null);
    }
  };

  return {
    products,
    visibleProducts,
    categoryFilter,
    setCategoryFilter,
    error,
    deleteError,
    loading,
    saving,
    deletingProductId,
    message,
    form,
    imageFiles,
    imageSelectionError,
    handleProductChange,
    handleImageSelection,
    removeSelectedImage,
    handleProductSubmit,
    handleProductDelete,
    loadProducts,
  };
}
