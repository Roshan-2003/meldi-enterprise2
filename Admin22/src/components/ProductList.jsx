import {
  API_ORIGIN,
  CATEGORIES,
} from "../constants/productConstants";

import { getProductImageUrl } from "../utils/imageUtils";

export default function ProductList({
  products,
  visibleProducts,
  categoryFilter,
  setCategoryFilter,
  loading,
  error,
  deleteError,
  deletingProductId,
  onDelete,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5">
        <h2 className="text-lg font-bold">
          Catalog products
        </h2>

        <select
          aria-label="Filter products by category"
          value={categoryFilter}
          onChange={(event) =>
            setCategoryFilter(event.target.value)
          }
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:w-auto"
        >
          <option value="all">All categories</option>

          {CATEGORIES.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:m-5">
          Could not load products: {error}
        </p>
      )}

      {deleteError && (
        <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:m-5">
          Could not delete product: {deleteError}
        </p>
      )}

      {loading ? (
        <p className="p-8 text-center text-sm text-slate-500">
          Loading products...
        </p>
      ) : visibleProducts.length === 0 ? (
        <p className="p-8 text-center text-sm text-slate-500">
          {products.length
            ? "No products in this category yet."
            : "No admin-added products yet."}
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {visibleProducts.map((product) => (
            <li
              key={product._id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5"
            >
              <div className="flex flex-wrap gap-1.5 sm:max-w-36 sm:shrink-0">
                {product.images?.length ? (
                  product.images.map((image, index) => (
                    <img
                      key={`${image}-${index}`}
                      src={getProductImageUrl(image, API_ORIGIN)}
                      alt={`${product.name} ${index + 1}`}
                      className="h-14 w-14 rounded-lg bg-slate-100 object-cover sm:h-16 sm:w-16"
                    />
                  ))
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-400 sm:h-16 sm:w-16">
                    PRODUCT
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="break-words font-semibold">{product.name}</p>

                <p className="mt-1 text-xs text-slate-500">
                  {product.sku} · {product.category?.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Minimum {product.minOrderQty} {product.unit}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onDelete(product)}
                disabled={deletingProductId !== null}
                className="w-full shrink-0 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
              >
                {deletingProductId === product._id
                  ? "Deleting..."
                  : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
