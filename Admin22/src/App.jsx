import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_ORIGIN = new URL(API_BASE, window.location.origin).origin;
const CATEGORIES = [
  { name: "Bandsaw Machine Blade", slug: "bandsaw-machine-blade" },
  { name: "Industrial Blower", slug: "industrial-blower" },
  { name: "Industrial Heater", slug: "industrial-heater" },
  { name: "Industrial Tools", slug: "industrial-tools" },
];
const UNITS = ["Units", "Pieces", "Sets", "Meters", "Kg", "Boxes"];
const EMPTY_PRODUCT = {
  name: "",
  sku: "",
  categoryName: CATEGORIES[0].name,
  categorySlug: CATEGORIES[0].slug,
  description: "",
  image: "",
  minOrderQty: "1",
  unit: "Units",
};
const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600";

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: isFormData ? undefined : { "Content-Type": "application/json" },
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status}).`);
  }

  if (!data) {
    throw new Error("The server returned an invalid response.");
  }

  return data;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [imageFiles, setImageFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [success, setSuccess] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (activeTab !== "products" && activeTab !== "inquiries") {
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError("");

    const resource =
      activeTab === "products"
        ? { path: "/products", key: "products" }
        : { path: "/inquiries", key: "inquiries" };

    request(resource.path)
      .then((data) => {
        if (active) {
          const records = Array.isArray(data[resource.key])
            ? data[resource.key]
            : [];
          if (resource.key === "products") {
            setProducts(records);
          } else {
            setInquiries(records);
          }
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeTab, reloadKey]);

  const handleProductChange = (event) => {
    const { name, value } = event.target;
    if (name === "categoryName") {
      const category = CATEGORIES.find((item) => item.name === value);
      setForm((current) => ({
        ...current,
        categoryName: value,
        categorySlug: category?.slug || "",
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSavingProduct(true);
    setError("");
    setSuccess("");

    try {
      const body = new FormData();
      Object.entries(form).forEach(([key, value]) => body.append(key, value));
      imageFiles.forEach((file) => body.append("images", file));

      const data = await request("/products", {
        method: "POST",
        body,
      });

      setProducts((current) => [data.product, ...current]);
      setSuccess(`${data.product.name} added to the catalog.`);
      setForm(EMPTY_PRODUCT);
      setImageFiles([]);
      formElement.reset();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleProductDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}" from the catalog?`)) {
      return;
    }

    setDeletingProductId(product._id);
    setDeleteError("");

    try {
      await request(`/products/${encodeURIComponent(product._id)}`, {
        method: "DELETE",
      });
      setProducts((current) =>
        current.filter((item) => item._id !== product._id)
      );
    } catch (deleteRequestError) {
      setDeleteError(deleteRequestError.message);
    } finally {
      setDeletingProductId(null);
    }
  };

  const pageTitle = {
    dashboard: "Dashboard",
    products: "Products",
    inquiries: "Inquiries",
    categories: "Categories",
  }[activeTab];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        isSidebarOpen={sidebarOpen}
        onMenuToggle={() => setSidebarOpen((open) => !open)}
      />

      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {pageTitle}
            </h2>
          </div>

          {activeTab === "dashboard" && (
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setActiveTab("products")}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 sm:p-5"
              >
                <p className="text-sm text-slate-500">Catalog products</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">
                  {products.length}
                </p>
                <span className="mt-3 inline-block text-sm font-semibold text-blue-700">
                  Manage products
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 sm:p-5"
              >
                <p className="text-sm text-slate-500">Customer inquiries</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">
                  {inquiries.length}
                </p>
                <span className="mt-3 inline-block text-sm font-semibold text-blue-700">
                  View all inquiries
                </span>
              </button>
            </section>
          )}

          {activeTab === "products" && (
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-6">
              <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <h2 className="text-lg font-bold">Add a product</h2>

                <form
                  onSubmit={handleProductSubmit}
                  className="mt-4 space-y-4 sm:mt-5"
                >
                  <label className="block text-sm font-medium">
                    Product name *
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleProductChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    SKU *
                    <input
                      required
                      name="sku"
                      value={form.sku}
                      onChange={handleProductChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Category *
                    <select
                      required
                      name="categoryName"
                      value={form.categoryName}
                      onChange={handleProductChange}
                      className={inputClass}
                    >
                      {CATEGORIES.map((category) => (
                        <option key={category.slug} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium">
                    Description *
                    <textarea
                      required
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={handleProductChange}
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Product image URL
                    <input
                      type="url"
                      name="image"
                      value={form.image}
                      onChange={handleProductChange}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Upload images (up to 8, 5 MB each)
                    <input
                      type="file"
                      name="images"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      multiple
                      onChange={(event) =>
                        setImageFiles(Array.from(event.target.files || []))
                      }
                      className={`${inputClass} min-w-0 text-xs sm:text-sm file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-blue-700 sm:file:text-sm`}
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="block text-sm font-medium">
                      Minimum order
                      <input
                        type="number"
                        name="minOrderQty"
                        min="1"
                        required
                        value={form.minOrderQty}
                        onChange={handleProductChange}
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-sm font-medium">
                      Unit
                      <select
                        name="unit"
                        value={form.unit}
                        onChange={handleProductChange}
                        className={inputClass}
                      >
                        {UNITS.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                      {error}
                    </p>
                  )}
                  {success && (
                    <p
                      role="status"
                      className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700"
                    >
                      {success}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={savingProduct}
                    className="w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60"
                  >
                    {savingProduct
                      ? "Adding product..."
                      : "Add product to catalog"}
                  </button>
                </form>
              </section>

              <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5">
                  <div>
                    <h2 className="text-lg font-bold">Catalog products</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {products.length} product
                      {products.length === 1 ? "" : "s"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReloadKey((key) => key + 1)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                  >
                    Refresh
                  </button>
                </div>
                {deleteError && (
                  <p
                    role="alert"
                    className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:m-5"
                  >
                    Could not delete product: {deleteError}
                  </p>
                )}
                {loading ? (
                  <p className="p-8 text-center text-sm text-slate-500">
                    Loading products...
                  </p>
                ) : error ? (
                  <p role="alert" className="p-4 text-sm text-red-700 sm:p-5">
                    Could not load products: {error}
                  </p>
                ) : products.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-500">
                    No products have been added yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {products.map((product) => {
                      const image = product.images?.[0];
                      const imageUrl = image?.startsWith("/uploads/")
                        ? `${API_ORIGIN}${image}`
                        : image;

                      return (
                        <li
                          key={product._id}
                          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={product.name}
                                className="h-14 w-14 shrink-0 rounded-lg bg-slate-100 object-cover sm:h-16 sm:w-16"
                              />
                            ) : (
                              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-400 sm:h-16 sm:w-16">
                                No image
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold">
                                {product.name}
                              </p>
                              <p className="mt-1 truncate text-xs text-slate-500">
                                {product.sku} · {product.category?.name}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleProductDelete(product)}
                            disabled={deletingProductId !== null}
                            aria-label={`Delete ${product.name}`}
                            className="w-full shrink-0 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-wait disabled:opacity-60 sm:ml-auto sm:w-auto"
                          >
                            {deletingProductId === product._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </div>
          )}

          {activeTab === "inquiries" && (
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5">
                <div>
                  <h2 className="text-lg font-bold">All customer inquiries</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {inquiries.length} inquiry
                    {inquiries.length === 1 ? "" : "ies"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReloadKey((key) => key + 1)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                >
                  Refresh
                </button>
              </div>

              {loading ? (
                <p className="p-8 text-center text-sm text-slate-500">
                  Loading inquiries...
                </p>
              ) : error ? (
                <p role="alert" className="p-4 text-sm text-red-700 sm:p-5">
                  Could not load inquiries: {error}. Check that the backend is
                  running.
                </p>
              ) : inquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-slate-500">
                  No inquiries have been submitted yet.
                </p>
              ) : (
                <>
                  {/* Mobile Card View */}
                  <ul className="divide-y divide-slate-100 md:hidden">
                    {inquiries.map((inquiry) => (
                      <li
                        key={inquiry._id || inquiry.referenceId}
                        className="space-y-3 p-4 text-sm"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-900">
                              {inquiry.referenceId || "No reference"}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {inquiry.createdAt
                                ? new Date(inquiry.createdAt).toLocaleString()
                                : "Date unavailable"}
                            </p>
                          </div>
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                            {inquiry.quantity || 1} {inquiry.unit || "Units"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-2">
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              Customer
                            </p>
                            <p className="mt-0.5 font-semibold text-slate-900">
                              {inquiry.customerName}
                            </p>
                            {inquiry.companyName && (
                              <p className="text-xs text-slate-500">
                                {inquiry.companyName}
                              </p>
                            )}
                            {inquiry.city && (
                              <p className="text-xs text-slate-500">
                                {inquiry.city}
                              </p>
                            )}
                          </div>

                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              Contact
                            </p>
                            <p className="mt-0.5 break-all text-slate-800">
                              {inquiry.email}
                            </p>
                            <p className="text-slate-600">{inquiry.phone}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Product
                          </p>
                          <p className="mt-0.5 font-medium text-slate-900">
                            {inquiry.productName ||
                              inquiry.categoryName ||
                              "General inquiry"}
                          </p>
                        </div>

                        {inquiry.message && (
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              Requirement
                            </p>
                            <p className="mt-0.5 whitespace-pre-wrap break-words text-slate-600">
                              {inquiry.message}
                            </p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* Desktop & Tablet Table View */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-4 py-3">Reference / Date</th>
                          <th className="px-4 py-3">Customer</th>
                          <th className="px-4 py-3">Contact</th>
                          <th className="px-4 py-3">Product / Quantity</th>
                          <th className="px-4 py-3">Requirement</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {inquiries.map((inquiry) => (
                          <tr
                            key={inquiry._id || inquiry.referenceId}
                            className="align-top"
                          >
                            <td className="whitespace-nowrap px-4 py-4">
                              <p className="font-semibold">
                                {inquiry.referenceId || "No reference"}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {inquiry.createdAt
                                  ? new Date(inquiry.createdAt).toLocaleString()
                                  : "Date unavailable"}
                              </p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="font-semibold">
                                {inquiry.customerName}
                              </p>
                              {inquiry.companyName && (
                                <p className="mt-1 text-xs text-slate-500">
                                  {inquiry.companyName}
                                </p>
                              )}
                              {inquiry.city && (
                                <p className="mt-1 text-xs text-slate-500">
                                  {inquiry.city}
                                </p>
                              )}
                            </td>
                            <td className="px-4 py-4">
                              <p className="break-all">{inquiry.email}</p>
                              <p className="mt-1 text-slate-500">
                                {inquiry.phone}
                              </p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="font-medium">
                                {inquiry.productName ||
                                  inquiry.categoryName ||
                                  "General inquiry"}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {inquiry.quantity || 1}{" "}
                                {inquiry.unit || "Units"}
                              </p>
                            </td>
                            <td className="max-w-sm whitespace-pre-wrap break-words px-4 py-4 text-slate-600">
                              {inquiry.message}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          )}

          {activeTab === "categories" && (
            <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-lg font-bold">Product categories</h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CATEGORIES.map((category) => (
                  <li
                    key={category.slug}
                    className="rounded-lg border border-slate-200 p-4 text-sm font-medium"
                  >
                    {category.name}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
