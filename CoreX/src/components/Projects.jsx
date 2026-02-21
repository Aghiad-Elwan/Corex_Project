import React, { useState } from "react";
import { useProjects } from "../context/ProjectsContext.jsx";
import { Link } from "react-router-dom";

export default function Projects() {
  const { projects, loading, error, refresh } = useProjects();
  const categories = ["ALL", "WEB DEVELOPMENT", "MOBILE APPS", "UI/UX"];
  const [activeCat, setActiveCat] = useState("ALL");

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  // ✅ للزوار: بس published
  // ✅ للأدمن: يشوف الكل (حتى draft) مع badge
  const visibleList = isAdmin ? projects : projects.filter((p) => p.status === "published");

  const filtered =
    activeCat === "ALL" ? visibleList : visibleList.filter((p) => p.category === activeCat);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-2 font-display uppercase tracking-wide">
            OUR PROJECTS
          </h2>
          <p className="text-gray-400 mb-8 text-lg">Showcasing Innovation & Expertise</p>

          <div className="flex flex-wrap gap-8 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`text-sm font-bold tracking-wide transition-all uppercase relative py-2 ${
                  activeCat === cat ? "text-accent" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {cat}
                {activeCat === cat && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent rounded-full shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* ✅ Loading Skeleton */}
          {loading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="glass-card rounded-3xl p-6 border border-white/10 animate-pulse"
              >
                <div className="flex flex-col xl:flex-row gap-6 h-full">
                  <div className="flex-1 order-2 xl:order-1">
                    <div className="h-6 w-2/3 bg-white/10 rounded mb-4"></div>

                    <div className="space-y-2 mb-6">
                      <div className="h-3 w-full bg-white/10 rounded"></div>
                      <div className="h-3 w-11/12 bg-white/10 rounded"></div>
                      <div className="h-3 w-9/12 bg-white/10 rounded"></div>
                    </div>

                    <div className="h-4 w-32 bg-white/10 rounded mb-6"></div>

                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-white/10 rounded-lg"></div>
                      <div className="w-12 h-12 bg-white/10 rounded-lg"></div>
                      <div className="w-12 h-12 bg-white/10 rounded-lg"></div>
                    </div>
                  </div>

                  <div className="flex-1 order-1 xl:order-2">
                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                      <div className="relative w-full pt-[100%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          {/* ✅ Error State */}
          {!loading && error && (
            <div className="md:col-span-2 glass-card rounded-3xl p-6 border border-red-500/20 bg-red-500/5">
              <p className="text-red-200 font-bold mb-1">Failed to load projects</p>
              <p className="text-red-200/70 text-sm">{error}</p>

              <button
                onClick={refresh}
                className="mt-4 btn-gradient px-6 py-2 rounded-xl font-bold"
              >
                Retry
              </button>
            </div>
          )}

          {/* ✅ Normal List */}
          {!loading &&
            !error &&
            filtered.map((project) => (
              <div
                key={project.id}
                className="glass-card rounded-3xl p-6 transition-all duration-300 group hover:-translate-y-2 hover:border-accent/30 hover:bg-[#131B2C]/50"
              >
                <div className="flex flex-col xl:flex-row gap-6 h-full">
                  <div className="flex-1 flex flex-col justify-center order-2 xl:order-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-bold text-white mb-3 font-display">
                        {project.title}
                      </h3>

                      {isAdmin && project.status !== "published" && (
                        <span className="mb-2 text-xs px-2 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/25 text-yellow-200">
                          draft
                        </span>
                      )}
                    </div>

                    {/* ✅ 3 lines then ... */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                      {project.description || project.desc}
                    </p>

                    <Link
                      to={`/projects/${project.id}`}
                      className="self-start text-accent text-sm font-bold tracking-wider hover:text-white transition-colors flex items-center gap-1 group-hover:gap-2 mb-6"
                    >
                      VIEW PROJECT{" "}
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>

                    <div className="flex gap-3">
                      {(project.images || []).slice(0, 3).map((thumb, idx) => (
                        <div
                          key={idx}
                          className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 hover:border-accent cursor-pointer transition-all transform hover:scale-110 shadow-lg"
                        >
                          <img
                            src={thumb}
                            alt="thumb"
                            className="w-full h-full object-cover opacity-80 hover:opacity-100"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ✅ Main image square */}
                  <div className="flex-1 relative order-1 xl:order-2">
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg relative group-hover:shadow-[0_0_20px_rgba(45,212,191,0.1)] transition-shadow bg-black/40">
                      <div className="relative w-full pt-[100%]">
                        <img
                          src={project.mainImage || project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          {/* ✅ Empty state */}
          {!loading && !error && filtered.length === 0 && (
            <div className="text-gray-400 md:col-span-2">No projects found.</div>
          )}
        </div>
      </div>
    </section>
  );
}
