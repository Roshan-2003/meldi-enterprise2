import {
  CATEGORIES,
  PRODUCT_UNITS,
} from "../constants/productConstants";

export default function ProductForm({
  form,
  imageFiles,
  imageSelectionError,
  error,
  message,
  saving,
  onChange,
  onImageSelection,
  onRemoveImage,
  onSubmit,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold">Add a product</h2>

      <p className="mt-1 text-sm text-slate-500">
        New products are published to the customer catalog.
      </p>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <label className="block text-sm font-medium">
          Product name *
          <input
            required
            name="name"
            value={form.name}
            onChange={onChange}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-600"
          />
        </label>

        <label className="block text-sm font-medium">
          SKU *
          <input
            required
            name="sku"
            value={form.sku}
            onChange={onChange}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-600"
          />
        </label>

        <label className="block text-sm font-medium">
          Category *
          <select
            required
            name="categoryName"
            value={form.categoryName}
            onChange={onChange}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-600"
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
            onChange={onChange}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-600"
          />
        </label>

        <label className="block text-sm font-medium">
          Product image URL
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={onChange}
            placeholder="https://..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-600"
          />
        </label>

        <div>
          <label
            className="block text-sm font-medium"
            htmlFor="product-photos"
          >
            Add photos to gallery (up to 8)
          </label>

          <input
            id="product-photos"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={onImageSelection}
            className="mt-1.5 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs sm:file:text-sm file:font-semibold file:text-blue-700"
          />

          <p className="mt-1 text-xs text-slate-500">
            JPG, PNG, WEBP, or GIF; maximum 5 MB per photo.
          </p>

          {imageSelectionError && (
            <p role="alert" className="mt-2 text-sm text-red-700">
              {imageSelectionError}
            </p>
          )}

          {imageFiles.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {imageFiles.map((image) => (
                <div key={image.id} className="relative">
                  <img
                    src={image.preview}
                    alt={image.file.name}
                    className="h-20 w-full rounded-lg bg-slate-100 object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => onRemoveImage(image.id)}
                    aria-label={`Remove ${image.file.name}`}
                    className="absolute right-1 top-1 rounded-full bg-slate-900/80 px-2 py-1 text-xs font-bold text-white"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Minimum order
            <input
              type="number"
              min="1"
              required
              name="minOrderQty"
              value={form.minOrderQty}
              onChange={onChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-600"
            />
          </label>

          <label className="block text-sm font-medium">
            Unit
            <select
              name="unit"
              value={form.unit}
              onChange={onChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-600"
            >
              {PRODUCT_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60"
        >
          {saving ? "Adding product..." : "Add product to catalog"}
        </button>
      </form>
    </section>
  );
}
