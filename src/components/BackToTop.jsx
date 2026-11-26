import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700 bg-[#111114]/95 text-zinc-300 shadow-lg backdrop-blur-xs transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
