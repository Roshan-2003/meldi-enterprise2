export default function InquiryTable({ inquiries }) {
  return (
    <>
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
                  <p className="text-xs text-slate-500">{inquiry.companyName}</p>
                )}
                {inquiry.city && (
                  <p className="text-xs text-slate-500">{inquiry.city}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Contact
                </p>
                <p className="mt-0.5 break-all text-slate-800">{inquiry.email}</p>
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

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Inquiry / date</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Contact</th>
              <th className="px-5 py-3">Product / quantity</th>
              <th className="px-5 py-3">Requirement</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {inquiries.map((inquiry) => (
              <tr
                key={inquiry._id || inquiry.referenceId}
                className="align-top"
              >
                <td className="whitespace-nowrap px-5 py-4">
                  <p className="font-semibold">
                    {inquiry.referenceId || "No reference"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {inquiry.createdAt
                      ? new Date(inquiry.createdAt).toLocaleString()
                      : "Date unavailable"}
                  </p>
                </td>

                <td className="px-5 py-4">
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

                <td className="px-5 py-4">
                  <p className="break-all">{inquiry.email}</p>
                  <p className="mt-1 text-slate-500">
                    {inquiry.phone}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium">
                    {inquiry.productName ||
                      inquiry.categoryName ||
                      "General inquiry"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {inquiry.quantity || 1} {inquiry.unit || "Units"}
                  </p>
                </td>

                <td className="max-w-sm whitespace-pre-wrap break-words px-5 py-4 text-slate-600">
                  {inquiry.message}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
