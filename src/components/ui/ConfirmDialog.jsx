import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/cn';
import Button from './Button';
import Modal from './Modal';
import { useSurface } from './useSurface';

/**
 * Dialog konfirmasi aksi sensitif seperti penghapusan artikel atau pembatalan data.
 */
export default function ConfirmDialog({
  isOpen = false,
  onClose,
  onConfirm,
  title = 'Konfirmasi Tindakan',
  description = 'Apakah Anda yakin ingin melanjutkan tindakan ini? Perubahan tidak dapat dibatalkan.',
  variant = 'danger',
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  loading = false,
  isLoading = false,
  surface,
}) {
  const mode = useSurface(surface);
  const busy = Boolean(loading || isLoading);

  const iconTone =
    variant === 'danger'
      ? mode === 'dark'
        ? 'bg-red-950/50 border-red-900/60 text-red-400'
        : 'bg-red-50 border-red-200 text-red-600'
      : variant === 'warning'
        ? mode === 'dark'
          ? 'bg-amber-950/50 border-amber-900/60 text-amber-400'
          : 'bg-amber-50 border-amber-200 text-amber-600'
        : mode === 'dark'
          ? 'bg-semesta/20 border-semesta/40 text-purple-300'
          : 'bg-semesta/10 border-semesta/30 text-semesta';

  const confirmVariant = variant === 'danger' ? 'danger' : 'primary';
  const descClass = mode === 'dark' ? 'text-zinc-300' : 'text-zinc-600';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      surface={mode}
      footer={
        <>
          <Button variant="white" surface={mode} onClick={onClose} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} surface={mode} onClick={onConfirm} loading={busy}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            'inline-flex items-center justify-center w-10 h-10 border rounded-none shrink-0',
            iconTone
          )}
        >
          <AlertTriangle className="w-5 h-5" />
        </span>
        <p className={cn('text-sm leading-relaxed', descClass)}>{description}</p>
      </div>
    </Modal>
  );
}
