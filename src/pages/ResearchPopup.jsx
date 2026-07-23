import { useEffect, useState } from "react";
import { FaTimes, FaExternalLinkAlt } from "react-icons/fa";

function ResearchPopup({ item, onClose }) {
  const gallery = item.images?.length
    ? item.images
    : item.image
      ? [item.image]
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
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm"></div>

      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-line shadow-[0_20px_60px_rgba(28,43,38,0.15)]"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>

        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 rounded-xl bg-mist border border-line flex items-center justify-center text-muted hover:text-ink hover:border-accent/40 transition-all"
        >
          <FaTimes className="text-sm" />
        </button>

        <div className="grid md:grid-cols-[1fr_1.4fr]">
          <div className="bg-mist/80 p-8 flex flex-col gap-6 border-r border-line">
            {gallery.length > 0 && (
              <div>
                <div className="w-full h-52 rounded-2xl overflow-hidden bg-mist-deep">
                  <img
                    src={gallery[activeIndex]}
                    alt={item.imageAlt}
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
                        className={`shrink-0 w-14 h-11 rounded-lg overflow-hidden border transition-all ${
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

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold bg-accent-soft text-accent rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="space-y-4">
              {item.details?.authors && (
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Authors
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    {item.details.authors}
                  </p>
                </div>
              )}
              {item.details?.journal && (
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Journal / Venue
                  </p>
                  <p className="text-muted text-sm">{item.details.journal}</p>
                </div>
              )}
              {item.details?.supervisor && (
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Supervisor
                  </p>
                  <p className="text-muted text-sm">
                    {item.details.supervisor}
                  </p>
                </div>
              )}
              {item.details?.year && (
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    Year
                  </p>
                  <p className="text-muted text-sm">{item.details.year}</p>
                </div>
              )}
              {item.details?.doi && (
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    DOI
                  </p>
                  <p className="text-muted text-sm break-all">
                    {item.details.doi}
                  </p>
                </div>
              )}
            </div>

            {item.link && item.link !== "#" && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 w-full btn-primary py-3 rounded-xl font-bold text-sm"
              >
                <FaExternalLinkAlt className="text-xs" /> View Published Paper
              </a>
            )}
          </div>

          <div className="p-8 flex flex-col gap-6">
            <h2 className="font-display text-2xl font-semibold text-ink leading-snug pr-10">
              {item.title}
            </h2>

            <div>
              <h4 className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                Overview
              </h4>
              <p className="text-muted leading-relaxed text-sm">
                {item.description}
              </p>
            </div>

            {item.details?.highlights && (
              <div>
                <h4 className="text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-3">
                  {item.details.highlights.map((h, i) => (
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
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.93) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ResearchPopup;
