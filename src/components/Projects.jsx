import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, FolderGit2 } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="border-b border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Proyek"
          title="Karya & Dokumentasi Proyek"
          description="Proyek didokumentasikan secara terstruktur mencakup tujuan, teknologi yang digunakan, dan kontribusi pribadi."
        />

        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-start gap-3 rounded-lg border border-zinc-800 bg-[#111114] p-6 sm:flex-row sm:items-center sm:gap-4 sm:p-8"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <FolderGit2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-100 sm:text-base">
                Proyek sedang dalam tahap pengembangan dan dokumentasi.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Setiap proyek yang dipublikasikan di sini nantinya akan disertai
                tujuan teknis, daftar teknologi, serta tautan repositori yang
                terverifikasi.
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#111114] transition-colors hover:border-zinc-700"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden border-b border-zinc-800 bg-[#09090B]">
                  <img
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded border border-zinc-700/80 bg-[#09090B]/90 px-2 py-0.5 font-mono text-[11px] text-zinc-300 backdrop-blur-xs">
                    {project.category}
                  </span>
                </div>

                {/* Isi Kartu */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold leading-snug text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-zinc-800/80 pt-3.5 text-xs">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Tujuan:
                      </span>
                      <p className="mt-0.5 leading-relaxed text-zinc-300">
                        {project.objective}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Kontribusi Saya:
                      </span>
                      <p className="mt-0.5 leading-relaxed text-zinc-400">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  {/* Teknologi */}
                  <ul
                    aria-label="Teknologi yang digunakan"
                    className="mt-4 mb-5 flex flex-wrap gap-1.5"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-zinc-800 bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Aksi Kartu */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-zinc-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Detail Proyek</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Demo Langsung</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
