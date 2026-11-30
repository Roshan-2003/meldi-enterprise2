import { useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Tags,
  Settings,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    value: "dashboard",
  },
  {
    name: "Products",
    icon: Package,
    value: "products",
  },
  {
    name: "Inquiries",
    icon: MessageSquare,
    value: "inquiries",
  },
  {
    name: "Categories",
    icon: Tags,
    value: "categories",
  },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  isOpen = false,
  onClose = () => {},
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelectTab = (value) => {
    setActiveTab(value);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-in-out lg:sticky lg:top-[81px] lg:z-auto lg:h-[calc(100vh-81px)] lg:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
        }`}
      >
        {/* Mobile Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 lg:hidden">
          <span className="text-sm font-bold uppercase tracking-wider text-slate-700">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4 sm:py-5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSelectTab(item.value)}
                className={`group flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.name}
                </span>

                {isActive && <ChevronRight size={17} />}
              </button>
            );
          })}
        </nav>

        {/* Bottom Menu */}
        <div className="space-y-1.5 border-t border-slate-100 px-3 py-4 sm:py-5">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            <Settings size={19} />
            Settings
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
