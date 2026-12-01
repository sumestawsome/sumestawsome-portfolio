import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Tombol salin teks atau cuplikan kode ke clipboard dengan umpan balik state Tersalin.
 */
export default function CopyButton({
  text = '',
  value,
  label = 'Salin',
  copiedLabel = 'Tersalin',
  size = 'sm',
  variant = 'outline',
  surface,
  className = '',
  onCopied,
}) {
  const [copied, setCopied] = useState(false);
  const mode = useSurface(surface);
  const targetText = value !== undefined ? value : text;

  const handleCopy = async () => {
    if (!targetText && targetText !== '') return;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(String(targetText));
      }
      setCopied(true);
      onCopied?.(String(targetText));
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Gagal menyalin teks:', err);
    }
  };

  const sizeClass =
    size === 'md'
      ? 'h-9 px-3 text-xs gap-1.5'
      : 'h-8 px-2.5 text-[11px] gap-1.5';

  const variantClass =
    variant === 'dark' || mode === 'dark'
      ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
      : 'bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex items-center justify-center rounded-none shadow-none font-mono font-semibold transition-colors duration-150 cursor-pointer select-none',
        sizeClass,
        copied
          ? 'bg-emerald-600 text-white border border-emerald-600 hover:bg-emerald-600'
          : variantClass,
        className
      )}
      title={copied ? copiedLabel : label}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 shrink-0 opacity-80" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
