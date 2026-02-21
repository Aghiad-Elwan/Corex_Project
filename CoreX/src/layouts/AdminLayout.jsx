import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/admin/Sidebar.jsx";
import Topbar from "../components/admin/Topbar.jsx";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-white">
      <div className="flex">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <Sidebar variant="desktop" />
        </div>

        {/* Mobile sidebar (drawer) */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute left-0 top-0 bottom-0 w-[86%] max-w-[320px]">
              <Sidebar variant="mobile" onClose={() => setSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
          <main className="px-4 sm:px-6 py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
