
export default function Tabs({
  activeTab,
  setActiveTab,
  inquiryCount,
  productCount,
}) {
  const tabClass = (tab) =>
    `border-b-2 px-4 py-3 text-sm font-semibold ${
      activeTab === tab
        ? "border-blue-700 text-blue-700"
        : "border-transparent text-slate-500 hover:text-slate-900"
    }`;

  return (
    <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200">
      <button
        type="button"
        onClick={() => setActiveTab("inquiries")}
        className={tabClass("inquiries")}
      >
        Inquiries ({inquiryCount})
      </button>

      <button
        type="button"
        onClick={() => setActiveTab("products")}
        className={tabClass("products")}
      >
        Products ({productCount})
      </button>
    </div>
  );
}
