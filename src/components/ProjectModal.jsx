import { useEffect, useRef } from 'react';
import { ExternalLink, FolderGit2, X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousActiveElement = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-zinc-800 bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-800 bg-[#111114]/95 px-6 py-4 backdrop-blur-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-emerald-400">{project.category}</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400">{project.status}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 text-lg font-semibold text-zinc-100 sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="rounded-md border border-zinc-800 bg-[#09090B] p-1.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Isi Modal */}
        <div className="space-y-6 p-6">
          <div className="overflow-hidden rounded-md border border-zinc-800 bg-[#09090B]">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              className="aspect-video w-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Ringkasan
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              {project.shortDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-zinc-800 bg-[#09090B] p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Tujuan Proyek
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {project.objective}
              </p>
            </div>

            <div className="rounded-md border border-zinc-800 bg-[#09090B] p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Kontribusi Saya
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {project.contribution}
              </p>
            </div>
          </div>

          {project.details?.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Ruang Lingkup & Catatan Teknis
              </h4>
              <ul className="mt-2 space-y-2">
                {project.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Teknologi
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-zinc-800 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-[#09090B] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>Repositori ({project.githubLabel})</span>
                </a>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Buka Demo Langsung</span>
                </a>
              ) : (
                <span className="font-mono text-xs text-zinc-500">
                  Demo langsung: Belum tersedia
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
