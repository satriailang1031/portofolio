import { motion } from 'framer-motion';
import { BookOpen, Cpu, GraduationCap, Shield } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS = [Cpu, Shield, BookOpen];

export function About() {
  const { about } = profile;

  return (
    <section id="about" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          label="Tentang Saya"
          title="Latar Belakang, Pola Pikir & Arah"
          description="Gambaran jujur ​​tentang apa yang saya pelajari, bagaimana saya menganalisis masalah teknis, dan ke mana rasa ingin tahu saya terfokus."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Narrative & Approach */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-4">
              {about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {about.approachPillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="rounded-lg border border-zinc-800 bg-[#111114] p-4"
                  >
                    <Icon className="h-4 w-4 text-emerald-400" />
                    <h3 className="mt-3 text-sm font-semibold text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Education & Interests Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-zinc-800 bg-[#111114] p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-semibold text-zinc-100">
                  Latar Belakang Pendidikan
                </h3>
              </div>

              <div className="mt-4 space-y-2 border-l-2 border-emerald-500/40 pl-4">
                <p className="text-sm font-medium text-zinc-100">
                  {about.education.program}
                </p>
                <p className="font-mono text-xs text-emerald-400">
                  {about.education.timeframe}
                </p>
                <p className="text-sm text-zinc-400">
                  {about.education.institution}
                </p>
                <p className="pt-1 text-xs leading-relaxed text-zinc-500">
                  {about.education.courseworkNote}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-[#111114] p-6">
              <h3 className="text-base font-semibold text-zinc-100">
                Bidang Minat Utama
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Bidang-bidang yang saya pelajari, praktikkan, dan ingin kembangkan secara aktif.
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-zinc-800 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-300"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
