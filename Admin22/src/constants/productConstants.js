
export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const API_ORIGIN = new URL(
  API_BASE,
  window.location.origin
).origin;

export const CATEGORIES = [
  { name: "Bandsaw Machine Blade", slug: "bandsaw-machine-blade" },
  { name: "Industrial Blower", slug: "industrial-blower" },
  { name: "Industrial Heater", slug: "industrial-heater" },
  { name: "Industrial Tools", slug: "industrial-tools" },
];

export const EMPTY_PRODUCT = {
  name: "",
  sku: "",
  categoryName: CATEGORIES[0].name,
  categorySlug: CATEGORIES[0].slug,
  description: "",
  image: "",
  unit: "Units",
  minOrderQty: "1",
};

export const PRODUCT_UNITS = [
  "Units",
  "Pieces",
  "Sets",
  "Meters",
  "Kg",
  "Boxes",
];
