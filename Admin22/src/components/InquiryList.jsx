
import InquiryTable from "./InquiryTable";

export default function InquiryList({
  inquiries,
  query,
  setQuery,
  error,
  loading,
  onRefresh,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5">
        <div>
          <h2 className="text-lg font-bold">
            Customer inquiries
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Automatically refreshed every 15 seconds.
          </p>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search inquiries..."
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 sm:w-64"
          />

          <button
            type="button"
            onClick={onRefresh}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="m-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          Could not load inquiries: {error}. Check that the backend is running.
        </p>
      )}

      {loading ? (
        <p className="p-8 text-center text-sm text-slate-500">
          Loading inquiries...
        </p>
      ) : inquiries.length === 0 ? (
        <p className="p-10 text-center text-sm text-slate-500">
          No inquiries match your search.
        </p>
      ) : (
        <InquiryTable inquiries={inquiries} />
      )}
    </section>
  );
}
