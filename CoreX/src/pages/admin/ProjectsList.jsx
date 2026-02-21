import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProjects } from "../../context/ProjectsContext.jsx";

const categories = ["ALL", "WEB DEVELOPMENT", "MOBILE APPS", "UI/UX"];
const statuses = ["ALL", "draft", "published"];

export default function ProjectsList() {
  const { projects, loading, deleteProject, togglePublish } = useProjects();
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [cat, setCat] = useState("ALL");
  const [st, setSt] = useState("ALL");
  const [sort, setSort] = useState("new"); // new | old
  const [confirmId, setConfirmId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    let list = [...projects];

    if (t) {
      list = list.filter((p) =>
        [p.title, p.category, p.status, (p.tags || []).join(" "), p.description]
          .join(" ")
          .toLowerCase()
          .includes(t)
      );
    }

    if (cat !== "ALL") list = list.filter((p) => p.category === cat);
    if (st !== "ALL") list = list.filter((p) => p.status === st);

    list.sort((a, b) => {
      const da = new Date(a.createdAt).getTime();
      const db = new Date(b.createdAt).getTime();
      return sort === "new" ? db - da : da - db;
    });

    return list;
  }, [projects, q, cat, st, sort]);

  const onToggle = async (id) => {
    setBusyId(id);
    try {
      await togglePublish(id);
    } finally {
      setBusyId(null);
    }
  };

  const onDelete = async (id) => {
    setBusyId(id);
    try {
      await deleteProject(id);
    } finally {
      setBusyId(null);
      setConfirmId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-display text-3xl font-bold">Projects</h2>
          <p className="text-gray-400">Search, filter, publish, edit, delete.</p>
        </div>

        <Link to="/admin/projects/new" className="btn-gradient px-6 py-3 rounded-xl font-bold">
          + Add Project
        </Link>
      </div>

      <div className="glass-card rounded-3xl p-5 border border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search..."
            className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
          />

          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={st}
            onChange={(e) => setSt(e.target.value)}
            className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
          >
            <option value="new">Sort: Newest</option>
            <option value="old">Sort: Oldest</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="text-gray-300 text-sm bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          Loading projects...
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="glass-card rounded-3xl p-5 border border-white/10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-xl font-bold">{p.title}</div>
                <div className="text-gray-400 text-sm mt-1">
                  {p.category} •{" "}
                  <span className={p.status === "published" ? "text-emerald-400" : "text-yellow-300"}>
                    {p.status}
                  </span>
                </div>
              </div>

              <button
                disabled={busyId === p.id}
                onClick={() => onToggle(p.id)}
                className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-sm disabled:opacity-60"
              >
                {busyId === p.id ? "..." : p.status === "published" ? "Unpublish" : "Publish"}
              </button>
            </div>

            {p.mainImage && (
              <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 bg-black/30">
                <img src={p.mainImage} alt={p.title} className="w-full h-44 object-cover" />
              </div>
            )}

            {p.description && (
              <p className="mt-4 text-gray-300 text-sm leading-relaxed line-clamp-3">
                {p.description}
              </p>
            )}

            {p.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.slice(0, 6).map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 flex gap-3 justify-end">
              <button
                onClick={() => navigate(`/admin/projects/${p.id}/edit`)}
                className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
              >
                Edit
              </button>
              <button
                onClick={() => setConfirmId(p.id)}
                className="px-5 py-2.5 rounded-xl border border-red-500/30 text-red-300 hover:bg-red-500/10 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && !loading && <div className="text-gray-400">No projects found.</div>}

      {confirmId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6">
          <div className="glass-card w-full max-w-md rounded-3xl p-6 border border-white/10">
            <h3 className="font-display text-xl font-bold">Delete Project?</h3>
            <p className="text-gray-400 mt-2">This will remove it permanently.</p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmId(null)}
                className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                disabled={busyId === confirmId}
                onClick={() => onDelete(confirmId)}
                className="px-5 py-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 hover:bg-red-500/30 transition-all disabled:opacity-60"
              >
                {busyId === confirmId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
