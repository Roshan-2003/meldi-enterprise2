import { Menu, X } from "lucide-react";
import log from "../assets/meldi enterprise.jpeg";

export default function Header({ isSidebarOpen = false, onMenuToggle }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        {/* Left: Mobile Menu Toggle + Logo & Company Details */}
        <div className="flex min-w-0 items-center gap-3">
          {onMenuToggle && (
            <button
              type="button"
              onClick={onMenuToggle}
              aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isSidebarOpen}
              aria-controls="admin-sidebar"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 lg:hidden"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}

          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm sm:h-12 sm:w-12">
            <img
              src={log}
              alt="Medli Enterprise Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex min-w-0 flex-col">
            <p className="truncate text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700 sm:text-xs sm:tracking-[0.18em]">
              Medli Enterprise
            </p>

            <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
              Admin Dashboard
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
