import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext.jsx";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { projects } = useProjects();

  const project = useMemo(() => projects.find((p) => p.id === id), [projects, id]);

  // ✅ Scroll to top whenever we enter / change project
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  // ✅ Popup state
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const modalImages = useMemo(() => {
    if (!project) return [];

    const main = project.mainImage?.trim();
    const gallery = Array.isArray(project.galleryImages)
      ? project.galleryImages
          .map((x) => (typeof x === "string" ? x.trim() : ""))
          .filter(Boolean)
      : [];

    const dedupedGallery = main ? gallery.filter((g) => g !== main) : gallery;
    return main ? [main, ...dedupedGallery] : dedupedGallery;
  }, [project]);

  const hasMain = !!project?.mainImage?.trim();
  const gallery = Array.isArray(project?.galleryImages) ? project.galleryImages : [];

  const openModal = (idx = 0) => {
    setActiveIndex(idx);
    setIsOpen(true);
  };

  const closeModal = useCallback(() => setIsOpen(false), []);

  const prev = useCallback(() => {
    if (!modalImages.length) return;
    setActiveIndex((i) => (i - 1 + modalImages.length) % modalImages.length);
  }, [modalImages.length]);

  const next = useCallback(() => {
    if (!modalImages.length) return;
    setActiveIndex((i) => (i + 1) % modalImages.length);
  }, [modalImages.length]);

  // ✅ ESC / arrows
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeModal, prev, next]);

  // ✅ helper: go home then scroll to section
  const scrollToId = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const goHome = useCallback(() => {
    navigate("/", { replace: false });
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  }, [navigate]);

  const goHomeAndScroll = useCallback(
    (sectionId) => {
      // إذا نحن أصلاً بالـ home (نادر هون)، اعمل scroll مباشرة
      if (location.pathname === "/") {
        scrollToId(sectionId);
        return;
      }

      navigate("/", { replace: false });
      setTimeout(() => {
        scrollToId(sectionId);
      }, 80);
    },
    [location.pathname, navigate, scrollToId]
  );

  if (!project) {
    return (
      <section className="pt-36 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl p-10 border border-white/10">
            <h2 className="font-display text-3xl font-bold text-white">Project not found</h2>
            <p className="text-gray-400 mt-2">This project doesn’t exist (or was deleted).</p>

            <button
              onClick={() => goHomeAndScroll("projects")}
              className="mt-8 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
            >
              Back to Projects
            </button>
          </div>
        </div>
      </section>
    );
  }

  const created = project.createdAt ? new Date(project.createdAt).toLocaleDateString() : "";

  return (
    <section className="pt-28 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <div className="text-gray-500 tracking-[0.3em] text-xs uppercase">Project</div>
            <h1 className="font-display text-5xl font-bold text-white mt-2">{project.title}</h1>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              {project.category && (
                <span className="px-3 py-1 rounded-full text-xs border border-white/10 bg-black/30 text-gray-200">
                  {project.category}
                </span>
              )}

              {project.status && (
                <span
                  className={`px-3 py-1 rounded-full text-xs border border-white/10 ${
                    project.status === "published"
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "bg-yellow-500/10 text-yellow-300"
                  }`}
                >
                  {project.status}
                </span>
              )}

              {created && (
                <span className="px-3 py-1 rounded-full text-xs border border-white/10 bg-black/30 text-gray-300">
                  {created}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => goHomeAndScroll("projects")}
              className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back to Projects
            </button>

            {project.livePreview?.trim() && (
              <a
                href={project.livePreview.trim()}
                target="_blank"
                rel="noreferrer"
                className="btn-gradient px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2"
                title="Open Live Preview"
              >
                <span className="material-symbols-outlined">open_in_new</span>
                Live Preview
              </a>
            )}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left (main) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Main Image */}
            {project.mainImage?.trim() ? (
              <button
                type="button"
                onClick={() => openModal(0)}
                className="glass-card rounded-3xl border border-white/10 overflow-hidden w-full text-left group focus:outline-none focus:ring-2 focus:ring-accent/40"
                title="Open image"
              >
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            ) : (
              <div className="glass-card rounded-3xl border border-white/10 p-10">
                <div className="text-gray-400">No main image provided.</div>
              </div>
            )}

            {/* Description */}
            {project.description?.trim() && (
              <div className="glass-card rounded-3xl p-8 border border-white/10">
                <h3 className="font-display text-2xl font-bold text-white mb-3">About this project</h3>
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
              </div>
            )}

            {/* Gallery Images */}
            {gallery.length > 0 && (
              <div className="glass-card rounded-3xl p-8 border border-white/10">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 className="font-display text-2xl font-bold text-white">Gallery</h3>
                  <span className="text-sm text-gray-400">{gallery.length} images</span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => openModal((hasMain ? 1 : 0) + idx)}
                      className="text-left rounded-2xl overflow-hidden border border-white/10 bg-black/30 hover:border-accent/30 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/40"
                      title="Open image"
                    >
                      <img src={img} alt={`gallery-${idx}`} className="w-full h-44 object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right (sidebar) */}
          <div className="space-y-8">
            {/* Tags */}
            <div className="glass-card rounded-3xl p-8 border border-white/10">
              <h3 className="font-display text-xl font-bold text-white mb-4">Tags</h3>

              {Array.isArray(project.tags) && project.tags.length ? (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs border border-white/10 bg-black/30 text-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No tags.</p>
              )}
            </div>

            {/* CTA */}
            <div className="glass-card rounded-3xl p-8 border border-white/10">
              <h3 className="font-display text-xl font-bold text-white">Want something similar?</h3>
              <p className="text-gray-400 mt-2">Contact us and we’ll help you build it.</p>

              <button
                type="button"
                onClick={() => goHomeAndScroll("contact")}
                className="mt-6 btn-gradient px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2"
              >
                <span className="material-symbols-outlined">mail</span>
                Contact
              </button>
            </div>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-14 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goHomeAndScroll("projects")}
            className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
          >
            Browse more projects
          </button>

          <button
            type="button"
            onClick={goHome}
            className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
          >
            Go Home
          </button>
        </div>
      </div>

      {/* Popup / Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-5xl glass-card rounded-3xl border border-white/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top actions */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-black/20">
              <div className="text-sm text-gray-300 truncate">
                {activeIndex + 1} / {modalImages.length}
              </div>

              <div className="flex items-center gap-2">
                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      className="w-10 h-10 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center"
                      title="Previous"
                    >
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>

                    <button
                      type="button"
                      onClick={next}
                      className="w-10 h-10 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center"
                      title="Next"
                    >
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={closeModal}
                  className="w-10 h-10 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center"
                  title="Close"
                >
                  <span className="material-symbols-outlined text-accent">close</span>
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="bg-black/40 flex items-center justify-center">
              <img src={modalImages[activeIndex]} alt={`gallery-${activeIndex}`} className="max-h-[80vh] w-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectDetails;
