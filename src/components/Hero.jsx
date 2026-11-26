import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Terminal, User } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  const { identity, systemSpec, contact } = profile;
  const githubChannel = contact.channels.find((c) => c.id === 'github');
  const linkedinChannel = contact.channels.find((c) => c.id === 'linkedin');

  return (
    <section
      id="home"
      className="bg-tech-grid relative border-b border-zinc-800/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090B]/40 via-[#09090B]/80 to-[#09090B]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Kolom Identitas Utama */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111114] px-3 py-1 font-mono text-xs text-zinc-300">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              <span>{identity.focusLabel}</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl sm:leading-[1.12]">
              {identity.heroGreeting}
            </h1>

            <p className="mt-4 text-lg font-medium text-emerald-400 sm:text-xl">
              {identity.heroTitle}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {identity.heroTagline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {identity.heroContext}
            </p>

            {/* CTA Utama & Sekunder */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
              >
                <span>Jelajahi Proyek Saya</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
              >
                <User className="h-4 w-4 text-zinc-400" />
                <span>Tentang Saya</span>
              </a>
            </div>

            {/* Tautan Profil Eksternal */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-zinc-800/80 pt-6">
              {githubChannel && (
                <a
                  href={githubChannel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-400 transition-colors hover:text-emerald-400"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <span className="break-all font-mono text-xs text-zinc-500">
                    ({githubChannel.value})
                  </span>
                </a>
              )}
              {linkedinChannel && (
                <a
                  href={linkedinChannel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-400 transition-colors hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                  <span className="break-all font-mono text-xs text-zinc-500">
                    ({linkedinChannel.value})
                  </span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Kartu Spesifikasi Teknis */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-lg border border-zinc-800 bg-[#111114]">
              <div className="flex items-center justify-between border-b border-zinc-800 bg-[#18181B] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-mono text-xs text-zinc-300">
                    {systemSpec.headerLabel}
                  </span>
                </div>
              </div>

              <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                {systemSpec.entries.map((entry) => (
                  <div
                    key={entry.key}
                    className="border-b border-zinc-800/60 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="text-zinc-500">{entry.key}: </span>
                    {Array.isArray(entry.value) ? (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {entry.value.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-zinc-800 bg-[#09090B] px-2 py-0.5 text-emerald-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-zinc-200">{entry.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
