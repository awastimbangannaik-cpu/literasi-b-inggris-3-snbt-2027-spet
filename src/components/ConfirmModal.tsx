import { useEffect } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  tone: 'warning' | 'primary';
  title: string;
  description: string;
  statsLine?: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  tone,
  title,
  description,
  statsLine,
  confirmLabel,
  cancelLabel = 'Batal',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050d]/88 p-4"
      onClick={onCancel}
    >
      <div
        className="animate-panel-in w-full max-w-md rounded-2xl border border-slate-700 bg-[#081226] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          {tone === 'warning' ? (
            <AlertTriangle className="h-6 w-6 text-[#E5B95C] shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="h-6 w-6 text-cyan-300 shrink-0 mt-0.5" />
          )}
          <div className="min-w-0">
            <h2 id="confirm-modal-title" className="text-lg font-bold text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            {statsLine && (
              <p className="mt-3 rounded-lg border border-slate-800 bg-[#050c1b] px-3 py-2 font-mono text-xs text-cyan-200 tabular-nums">
                {statsLine}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-700 bg-[#0d1830] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-5 py-2 text-xs font-bold transition cursor-pointer ${
              tone === 'warning'
                ? 'bg-rose-500 text-white hover:bg-rose-400'
                : 'bg-cyan-400 text-[#040812] hover:brightness-110'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
