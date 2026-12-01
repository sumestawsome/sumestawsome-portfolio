import { useRef, useState } from 'react';
import { FileText, Image as ImageIcon, UploadCloud, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Area unggah berkas dan gambar drag-and-drop bergaris putus tegas (border-dashed rounded-none).
 */
export default function FileDropzone({
  file = null,
  onChange,
  accept = 'image/*,.pdf',
  label = 'Seret berkas ke sini atau klik untuk memilih',
  hint = 'Mendukung PNG, JPG, WEBP, atau PDF hingga 5MB',
  disabled = false,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleSelectFile = (selected) => {
    if (!selected || disabled) return;
    onChange?.(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped) {
      handleSelectFile(dropped);
    }
  };

  const baseSurface =
    mode === 'dark'
      ? 'bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-semesta'
      : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:border-semesta';

  const dragSurface =
    mode === 'dark'
      ? 'bg-semesta/15 border-semesta text-white'
      : 'bg-semesta/5 border-semesta text-semesta';

  const cardSurface =
    mode === 'dark'
      ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
      : 'bg-white border-zinc-200 text-zinc-800';

  if (file) {
    const isImage = file.type?.startsWith('image/');
    const sizeKb = file.size ? `${Math.max(1, Math.round(file.size / 1024))} KB` : 'Berkas siap';

    return (
      <div
        className={cn(
          'border rounded-none shadow-none p-3.5 flex items-center justify-between gap-3',
          cardSurface,
          className
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 bg-semesta/10 border border-semesta/30 text-semesta flex items-center justify-center rounded-none shrink-0">
            {isImage ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{file.name || 'berkas-terpilih'}</p>
            <p className="text-xs font-mono text-zinc-500">{sizeKb}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onChange?.(null)}
          disabled={disabled}
          aria-label="Hapus berkas"
          className={cn(
            'p-1.5 border text-zinc-500 hover:text-red-500 hover:border-red-500 rounded-none transition-colors cursor-pointer',
            mode === 'dark' ? 'border-zinc-700' : 'border-zinc-300'
          )}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={cn(
        'border-2 border-dashed rounded-none shadow-none p-6 text-center transition-colors duration-150',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        dragging ? dragSurface : baseSurface,
        className
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={(e) => handleSelectFile(e.target.files?.[0] || null)}
        className="hidden"
      />
      <UploadCloud className="w-7 h-7 mx-auto mb-2.5 text-semesta" />
      <p className="text-sm font-semibold">{label}</p>
      {hint ? <p className="text-xs font-mono text-zinc-500 mt-1">{hint}</p> : null}
    </div>
  );
}
