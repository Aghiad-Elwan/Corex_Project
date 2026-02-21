import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProjects } from "../../context/ProjectsContext.jsx";

const categories = ["WEB DEVELOPMENT", "MOBILE APPS", "UI/UX"];

const ProjectForm = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, addProject, updateProject } = useProjects();

  const current = useMemo(
    () => projects.find((p) => String(p.id) === String(id)),
    [projects, id]
  );

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("WEB DEVELOPMENT");
  const [status, setStatus] = useState("draft");
  const [tagsStr, setTagsStr] = useState("");
  const [description, setDescription] = useState("");
  const [livePreview, setLivePreview] = useState("");

  const [mainFile, setMainFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);

  const [existingMainUrl, setExistingMainUrl] = useState("");
  const [existingGalleryUrls, setExistingGalleryUrls] = useState([]);

  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (mode === "edit" && current) {
      setTitle(current.title || "");
      setCategory(current.category || "WEB DEVELOPMENT");
      setStatus(current.status || "draft");
      setTagsStr(Array.isArray(current.tags) ? current.tags.join(", ") : "");
      setDescription(current.description || "");
      setLivePreview(current.livePreview || "");
      setExistingMainUrl(current.mainImage || "");
      setExistingGalleryUrls(Array.isArray(current.galleryImages) ? current.galleryImages : []);
      setMainFile(null);
      setGalleryFiles([]);
    }
  }, [mode, current]);

  const onPickMainImage = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setMainFile(f);
    e.target.value = "";
  };

  const onPickGalleryImages = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setGalleryFiles((prev) => [...prev, ...files]);
    e.target.value = "";
  };

  const removeNewGalleryFile = (idx) => {
    setGalleryFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    if (!title.trim()) {
      setErr("Title is required.");
      return;
    }

    setBusy(true);
    try {
      const payload = {
        title,
        category,
        status,
        tagsStr,
        description,
        livePreview,
        mainFile,
        galleryFiles,
      };

      if (mode === "create") {
        await addProject(payload);
      } else if (mode === "edit" && id) {
        await updateProject(id, payload);
      }

      navigate("/admin/projects");
    } catch (e) {
      setErr(e?.message || "Request failed");
    } finally {
      setBusy(false);
    }
  };

  const mainPreview = mainFile ? URL.createObjectURL(mainFile) : existingMainUrl;

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-3xl font-bold">{mode === "create" ? "New Project" : "Edit Project"}</h2>
          <p className="text-gray-400">Connected to API (multipart/form-data).</p>
        </div>

        <button
          onClick={() => navigate("/admin/projects")}
          className="px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all"
        >
          Back
        </button>
      </div>

      <form onSubmit={onSubmit} className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
        <div>
          <label className="text-sm text-gray-300">Title *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
            placeholder="Project title..."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
            >
              <option value="draft">draft</option>
              <option value="published">published</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-300">Tags (comma separated)</label>
          <input
            value={tagsStr}
            onChange={(e) => setTagsStr(e.target.value)}
            className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
            placeholder="React, Tailwind, UI..."
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            className="mt-2 w-full rounded-2xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60 resize-none"
            placeholder="Write details about the project..."
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Main Image (upload)</label>
          <div className="mt-2">
            <input
              type="file"
              accept="image/*"
              onChange={onPickMainImage}
              className="block w-full text-sm text-gray-300
                file:mr-4 file:rounded-xl file:border-0
                file:bg-white/10 file:px-4 file:py-2.5
                file:text-white file:hover:bg-white/15
                file:cursor-pointer cursor-pointer"
            />
          </div>

          {mainPreview && (
            <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 bg-black/30">
              <img src={mainPreview} alt="main preview" className="w-full h-64 object-cover" />
            </div>
          )}
        </div>

        <div>
          <label className="text-sm text-gray-300">Project Images (Gallery)</label>
          <div className="mt-2">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onPickGalleryImages}
              className="block w-full text-sm text-gray-300
                file:mr-4 file:rounded-xl file:border-0
                file:bg-white/10 file:px-4 file:py-2.5
                file:text-white file:hover:bg-white/15
                file:cursor-pointer cursor-pointer"
            />
          </div>

          {existingGalleryUrls.length > 0 && (
            <div className="mt-4">
              <div className="text-sm text-gray-400 mb-2">Existing gallery</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {existingGalleryUrls.slice(0, 8).map((url, idx) => (
                  <div key={idx} className="rounded-2xl overflow-hidden border border-white/10 bg-black/30">
                    <img src={url} alt={`existing-${idx}`} className="w-full h-28 object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {galleryFiles.length > 0 && (
            <div className="mt-4">
              <div className="text-sm text-gray-400 mb-2">New images to upload</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {galleryFiles.map((file, idx) => (
                  <div key={idx} className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/30">
                    <img src={URL.createObjectURL(file)} alt={`new-${idx}`} className="w-full h-28 object-cover" />
                    <button
                      type="button"
                      onClick={() => removeNewGalleryFile(idx)}
                      className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/60 border border-white/10 hover:bg-black/80 transition-all flex items-center justify-center"
                      title="Remove"
                    >
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="text-sm text-gray-300">Live preview (optional)</label>
          <input
            value={livePreview}
            onChange={(e) => setLivePreview(e.target.value)}
            className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
            placeholder="https://your-project.com"
          />
        </div>

        {err && (
          <div className="text-red-300 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            {err}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/admin/projects")}
            className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button disabled={busy} className="btn-gradient px-6 py-3 rounded-xl font-bold disabled:opacity-60">
            {busy ? "Saving..." : mode === "create" ? "Create" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
