'use client';

import { CheckCircle2, Info } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'slate' | 'sage';
}

interface ToastContainerProps {
  toasts: ToastItem[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto bg-[#151C26] border px-4 py-3 rounded-xl shadow-2xl text-xs font-medium flex items-center gap-2.5 transition-all ${
            toast.tone === 'sage'
              ? 'border-[#35524B] text-[#DCE9E4]'
              : 'border-[#3B506B] text-[#D8DEE9]'
          }`}
        >
          {toast.tone === 'sage' ? (
            <CheckCircle2 className="w-4 h-4 text-[#6CA892] shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-[#7AA2D4] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
