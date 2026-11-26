import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const QUICK_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Keterampilan', href: '#skills' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Perjalanan Belajar', href: '#learning' },
  { label: 'Kontak', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { identity, contact, footer } = profile;

  const emailLink = contact.channels.find((c) => c.id === 'email');
  const githubLink = contact.channels.find((c) => c.id === 'github');
  const linkedinLink = contact.channels.find((c) => c.id === 'linkedin');

  return (
    <footer className="bg-[#09090B] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-800/80 pb-8 md:flex-row md:items-start">
          {/* Identitas */}
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs font-semibold text-emerald-400">
                {identity.monogram}
              </span>
              <span className="font-mono text-sm font-medium text-zinc-100">
                {identity.name}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              {identity.headlineRole}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              {footer.closingStatement}
            </p>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Navigasi
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-xs text-zinc-400">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan Sosial */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Tautan
            </h2>
            <div className="mt-3 flex items-center gap-3">
              {githubLink && (
                <a
                  href={githubLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub"
                  className="rounded-md border border-zinc-800 bg-[#111114] p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-emerald-400"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {linkedinLink && (
                <a
                  href={linkedinLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn"
                  className="rounded-md border border-zinc-800 bg-[#111114] p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {emailLink && (
                <a
                  href={emailLink.href}
                  aria-label="Kirim email"
                  className="rounded-md border border-zinc-800 bg-[#111114] p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {year} {identity.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Dibangun dengan React, Tailwind CSS & Vite.</p>
        </div>
      </div>
    </footer>
  );
}
