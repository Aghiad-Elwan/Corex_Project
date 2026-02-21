import { useMemo } from "react";
import { useProjects } from "../../context/ProjectsContext.jsx";
import { Link } from "react-router-dom";

export default function DashboardHome() {
  const { projects } = useProjects();

  const stats = useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.status === "published").length;
    const draft = total - published;
    return { total, published, draft };
  }, [projects]);

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-3xl p-6 border border-white/10">

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/admin/projects"
            className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
          >
            Manage Projects
          </Link>
          <Link
            to="/admin/projects/new"
            className="btn-gradient px-6 py-3 rounded-xl font-bold"
          >
            + New Project
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: "Total Projects", value: stats.total, icon: "inventory_2" },
          { label: "Published", value: stats.published, icon: "publish" },
          { label: "Draft", value: stats.draft, icon: "edit_note" },
        ].map((s) => (
          <div key={s.label} className="glass-card rounded-3xl p-6 border border-white/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-accent">{s.icon}</span>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
            <div className="mt-3 font-display text-4xl font-bold">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
