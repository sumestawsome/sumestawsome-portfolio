import { cn } from '@/lib/cn';
import CopyButton from './CopyButton';

/**
 * Kotak snippet kode siku tajam dengan header label bahasa dan tombol salin terintegrasi.
 */
export default function CodeBlock({
  code = '',
  language = 'jsx',
  filename = '',
  className = '',
}) {
  const label = filename || (language ? language.toUpperCase() : 'CODE');

  return (
    <div
      className={cn(
        'border border-zinc-800 bg-[#18181b] rounded-none shadow-none overflow-hidden',
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-[11px] font-mono text-zinc-400">
        <span className="font-semibold text-zinc-300 tracking-wider uppercase">{label}</span>
        <CopyButton text={code} label="Salin Kode" copiedLabel="Tersalin" surface="dark" />
      </div>
      <div className="overflow-x-auto code-scroll p-4">
        <pre className="m-0 font-mono text-xs sm:text-sm leading-relaxed text-zinc-200 whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
