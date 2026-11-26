import { motion } from 'framer-motion';

export function SectionHeader({ index, label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mb-10 max-w-2xl"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        {index} / {label}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
