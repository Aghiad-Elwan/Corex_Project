import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, auth } from "../lib/api";

const ProjectsContext = createContext(null);

function mapApiToUi(p) {
  return {
    id: String(p.id),
    title: p.title || "",
    category: p.category || "WEB DEVELOPMENT",
    status: p.status || "draft",
    description: p.description || "",
    mainImage: p.main_image_url || "",
    galleryImages: Array.isArray(p.gallery_images_urls) ? p.gallery_images_urls : [],
    tags: Array.isArray(p.tags) ? p.tags : [],
    createdAt: p.created_at || new Date().toISOString(),
    livePreview: p.live_preview || "",
  };
}

function tagsToApi(tagsStr) {
  return (tagsStr || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .join(", ");
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ أول ما يفتح: لودينغ
  const [error, setError] = useState("");

  const isAdmin = !!auth.getToken() || localStorage.getItem("isAdmin") === "true";

  const refresh = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await apiFetch(isAdmin ? "/admin/projects" : "/projects", {
        method: "GET",
        authRequired: isAdmin,
      });

      const list = Array.isArray(res?.data) ? res.data : [];
      setProjects(list.map(mapApiToUi));
    } catch (e) {
      setProjects([]);
      setError(e?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (payload) => {
    const fd = new FormData();
    fd.append("title", payload.title.trim());
    fd.append("category", payload.category);
    fd.append("status", payload.status);
    fd.append("description", payload.description.trim());
    fd.append("live_preview", payload.livePreview.trim());
    fd.append("tags", tagsToApi(payload.tagsStr));

    if (payload.mainFile) fd.append("main_image_file", payload.mainFile);
    (payload.galleryFiles || []).forEach((f) => fd.append("gallery_images_files[]", f));

    await apiFetch("/admin/projects", { method: "POST", body: fd, authRequired: true });
    await refresh();
  };

  const updateProject = async (id, payload) => {
    const fd = new FormData();
    fd.append("title", payload.title.trim());
    fd.append("category", payload.category);
    fd.append("status", payload.status);
    fd.append("description", payload.description.trim());
    fd.append("live_preview", payload.livePreview.trim());
    fd.append("tags", tagsToApi(payload.tagsStr));

    if (payload.mainFile) fd.append("main_image_file", payload.mainFile);
    (payload.galleryFiles || []).forEach((f) => fd.append("gallery_images_files[]", f));

    await apiFetch(`/admin/projects/${id}`, { method: "POST", body: fd, authRequired: true });
    await refresh();
  };

  const deleteProject = async (id) => {
    await apiFetch(`/admin/projects/${id}`, { method: "DELETE", authRequired: true });
    await refresh();
  };

  const togglePublish = async (id) => {
    const p = projects.find((x) => String(x.id) === String(id));
    if (!p) return;

    const nextStatus = p.status === "published" ? "draft" : "published";
    const fd = new FormData();
    fd.append("status", nextStatus);

    await apiFetch(`/admin/projects/${id}`, { method: "POST", body: fd, authRequired: true });
    await refresh();
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  const value = useMemo(
    () => ({
      projects,
      loading,
      error,
      isAdmin,
      refresh,
      addProject,
      updateProject,
      deleteProject,
      togglePublish,
    }),
    [projects, loading, error, isAdmin]
  );

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error("useProjects must be used within ProjectsProvider");
  return ctx;
}
