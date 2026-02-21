import { NavLink } from "react-router-dom";

function Item({ to, icon, label, onNavigate }) {
  return (
    <NavLink
      to={to}
      end={to === "/admin"}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 transition-all",
          isActive ? "bg-white/5 border-white/20" : "hover:bg-white/5",
        ].join(" ")
      }
    >
      <span className="material-symbols-outlined text-accent">{icon}</span>
      <span className="font-semibold">{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ variant = "desktop", onClose }) {
  const isMobile = variant === "mobile";

  return (
    <aside
      className={[
        isMobile
          ? "h-full px-4 py-6 bg-black/40 backdrop-blur-xl border-r border-white/10"
          : "w-72 shrink-0 min-h-screen sticky top-0 px-4 py-6 bg-black/30 border-r border-white/10",
      ].join(" ")}
    >
      <div className="glass-card rounded-3xl p-5 border border-white/10">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-accent text-2xl">dashboard</span>
            <div>
              <div className="font-display font-bold text-xl">CoreX Admin</div>
              <div className="text-gray-400 text-sm">Dashboard</div>
            </div>
          </div>

          {isMobile && (
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center"
              aria-label="Close sidebar"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Item to="/admin" icon="home" label="Home" onNavigate={isMobile ? onClose : undefined} />
          <Item
            to="/admin/projects"
            icon="folder"
            label="Projects"
            onNavigate={isMobile ? onClose : undefined}
          />
        </div>
      </div>

    </aside>
  );
}
