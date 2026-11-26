import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Code2, ShieldAlert, Wrench } from 'lucide-react';
import { skillCategories, skillStatuses } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS = {
  'pemrograman-pengembangan': Code2,
  cybersecurity: ShieldAlert,
  'dev-tools': Wrench,
  'ai-productivity': Bot,
};

const STATUS_BADGE_STYLES = {
  Dipraktikkan: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Familiar: 'border-sky-500/35 bg-sky-500/10 text-sky-300',
  'Sedang Dipelajari': 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  Dieksplorasi: 'border-zinc-700 bg-zinc-800/70 text-zinc-300',
};

export function Skills() {
  const [selectedStatus, setSelectedStatus] = useState('Semua');

  const filteredCategories = skillCategories
    .map((category) => ({
      ...category,
      items:
        selectedStatus === 'Semua'
          ? category.items
          : category.items.filter((item) => item.status === selectedStatus),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <section id="skills" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="Keterampilan & Teknologi"
          title="Dasar-Dasar Teknis & Studi Aktif"
        />

        {/* Kontrol filter status kemampuan */}
        <div
          role="group"
          aria-label="Filter keterampilan berdasarkan tahap belajar"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {skillStatuses.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                aria-pressed={active}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-zinc-800 bg-[#111114] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {/* Grid Kategori Keterampilan */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.3, delay: catIdx * 0.04 }}
                className="flex flex-col rounded-lg border border-zinc-800 bg-[#111114] p-6"
              >
                <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-[#09090B] text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-3">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-md border border-zinc-800/70 bg-[#09090B]/70 p-3.5 transition-colors hover:border-zinc-700"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-zinc-100">
                          {skill.name}
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                            STATUS_BADGE_STYLES[skill.status] ||
                            STATUS_BADGE_STYLES.Dieksplorasi
                          }`}
                        >
                          {skill.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {skill.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
