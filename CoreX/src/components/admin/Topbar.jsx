import { useLocation, useNavigate } from "react-router-dom";

function getTitle(pathname) {
  if (pathname === "/admin") return "Admin Dashboard";
  if (pathname.startsWith("/admin/projects/new")) return "New Project";
  if (pathname.includes("/admin/projects/") && pathname.endsWith("/edit")) return "Edit Project";
  if (pathname.startsWith("/admin/projects")) return "Projects";
  return "Admin";
}

export default function Topbar({ onOpenSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const onLogout = () => {
    localStorage.removeItem("isAdmin");
    // إذا عندك token كمان:
    localStorage.removeItem("corex_token");
    localStorage.removeItem("corex_user");
    navigate("/admin/login");
  };

  const goHome = () => {
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 py-4 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile menu button */}
          <button
            onClick={onOpenSidebar}
            className="lg:hidden w-10 h-10 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center"
            aria-label="Open sidebar"
          >
            <span className="material-symbols-outlined text-accent">menu</span>
          </button>

          <div className="min-w-0">
            <div className="text-xs tracking-[0.3em] text-gray-400 uppercase">COREX</div>
            <div className="font-display text-xl sm:text-2xl font-bold truncate">
              {getTitle(pathname)}
            </div>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={goHome}
            className="px-4 sm:px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2"
            title="Go to Home"
          >
            <span className="material-symbols-outlined text-accent">home</span>
            <span className="hidden sm:inline">GO TO HOME</span>
          </button>

          <button
            onClick={onLogout}
            className="px-4 sm:px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-accent">logout</span>
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
