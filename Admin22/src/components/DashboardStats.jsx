
export default function DashboardStats({
  inquiryCount,
  productCount,
}) {
  return (
    <section className="mb-7 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          All inquiries
        </p>

        <p className="mt-2 text-3xl font-bold">
          {inquiryCount}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Admin-added products
        </p>

        <p className="mt-2 text-3xl font-bold">
          {productCount}
        </p>
      </div>
    </section>
  );
}
