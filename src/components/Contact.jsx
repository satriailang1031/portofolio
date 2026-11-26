import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Info,
  Linkedin,
  Mail,
  Shield,
} from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const CHANNEL_ICONS = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  other: Shield,
};

export function Contact() {
  const { contact } = profile;

  return (
    <section
      id="contact"
      className="border-b border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Kontak"
          title={contact.heading}
          description={contact.description}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Saluran Kontak */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {contact.channels.map((channel, idx) => {
              const Icon = CHANNEL_ICONS[channel.id] || Mail;
              const isExternal = !channel.href.startsWith('mailto:');

              return (
                <motion.a
                  key={channel.id}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="group flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#111114] p-5 transition-colors hover:border-emerald-500/50 hover:bg-[#141418]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-emerald-400" />
                        <span className="text-sm font-semibold text-zinc-100">
                          {channel.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                    </div>

                    <p className="mt-3 break-all font-mono text-xs text-emerald-300 sm:text-sm">
                      {channel.value}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {channel.note}
                    </p>
                  </div>

                  {channel.isPlaceholder && (
                    <span className="mt-4 inline-block w-fit rounded border border-zinc-800 bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                      Placeholder dapat diedit
                    </span>
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Catatan Transparansi Situs Statis */}
          <div className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-[#111114] p-6 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-400">
                <Info className="h-4 w-4 shrink-0" />
                <h3 className="text-sm font-semibold text-zinc-100">
                  {contact.noFakeFormNotice.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {contact.noFakeFormNotice.description}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-4">
              <a
                href={contact.channels[0].href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" />
                <span>Kirim Email Langsung</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
