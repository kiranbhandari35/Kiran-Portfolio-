import { useEffect, useState } from "react";
import { FaTimes, FaExternalLinkAlt } from "react-icons/fa";

function ProjectPopup({ project, onClose }) {
  const gallery = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm"></div>

      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-line shadow-[0_20px_60px_rgba(28,43,38,0.15)]"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both" }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-accent rounded-t-3xl"></div>

        <div className="relative p-8 pb-0">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-xl bg-mist border border-line flex items-center justify-center text-muted hover:text-ink hover:border-accent/40 transition-all"
          >
            <FaTimes className="text-sm" />
          </button>

          {gallery.length > 0 && (
            <div className="mb-6">
              <div className="w-full h-52 rounded-2xl overflow-hidden bg-mist-deep">
                <img
                  src={gallery[activeIndex]}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border transition-all ${
                        i === activeIndex
                          ? "border-accent ring-2 ring-accent/30"
                          : "border-line opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-semibold bg-accent-soft text-accent rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>

          <h2 className="font-display text-2xl font-semibold text-ink leading-snug pr-10">
            {project.name}
          </h2>
        </div>

        <div className="p-8 pt-5 space-y-6">
          {project.details && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.details.organization && (
                <div className="bg-mist/80 rounded-xl p-4 border border-line sm:col-span-2">
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Organization
                  </p>
                  <p className="text-ink text-sm font-medium">
                    {project.details.organization}
                  </p>
                </div>
              )}
              {project.details.role && (
                <div className="bg-mist/80 rounded-xl p-4 border border-line">
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Role
                  </p>
                  <p className="text-ink text-sm font-medium">
                    {project.details.role}
                  </p>
                </div>
              )}
              {project.details.duration && (
                <div className="bg-mist/80 rounded-xl p-4 border border-line">
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Duration
                  </p>
                  <p className="text-ink text-sm font-medium">
                    {project.details.duration}
                  </p>
                </div>
              )}
            </div>
          )}

          <div>
            <h4 className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">
              Overview
            </h4>
            <p className="text-muted leading-relaxed text-sm">
              {project.description}
            </p>
          </div>

          {project.details?.highlights && (
            <div>
              <h4 className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.details.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0"></span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.details?.outcomes && (
            <div className="bg-accent-soft/60 border border-accent/15 rounded-2xl p-5">
              <h4 className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                Impact & Outcomes
              </h4>
              <ul className="space-y-2.5">
                {project.details.outcomes.map((o, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-ink/80"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0"></span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full btn-primary py-3 rounded-xl font-bold text-sm"
            >
              <FaExternalLinkAlt className="text-xs" /> View Full Project
            </a>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ProjectPopup;
