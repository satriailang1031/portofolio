import { motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  Globe,
  Network,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import { learningTracks } from '../data/learning';
import { SectionHeader } from './SectionHeader';

const TRACK_ICONS = {
  'web-development': Globe,
  'cybersecurity-fundamentals': ShieldCheck,
  networking: Network,
  'linux-sysadmin': TerminalSquare,
  programming: Cpu,
  'artificial-intelligence': Compass,
};

export function LearningJourney() {
  return (
    <section
      id="learning"
      className="border-b border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          label="Perjalanan Belajar"
          title="Pengembangan Teknis Berkelanjutan"
          description="Gambaran terstruktur tentang apa yang sedang saya pelajari secara aktif saat ini dan topik-topik yang akan saya pelajari selanjutnya di bidang pengembangan perangkat lunak, sistem, dan keamanan siber."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {learningTracks.map((track, idx) => {
            const Icon = TRACK_ICONS[track.id] || Compass;
            const hasNextToExplore =
              Array.isArray(track.nextToExplore) &&
              track.nextToExplore.length > 0;

            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="flex flex-col rounded-lg border border-zinc-800 bg-[#111114] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 bg-[#09090B] text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {track.stage}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-zinc-100">
                  {track.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {track.summary}
                </p>

                <div className="mt-5 space-y-4 border-t border-zinc-800/80 pt-4">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                      Sedang Dipelajari
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {track.currentlyStudying.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {hasNextToExplore && (
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Selanjutnya Dipelajari
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {track.nextToExplore.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
