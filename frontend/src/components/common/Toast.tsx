import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export interface ToastMessage {
  type: 'success' | 'error';
  text: string;
}

export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          className={`fixed bottom-6 right-6 z-[90] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-xl max-w-md ${
            toast.type === 'success'
              ? 'bg-[#10172A]/95 border-[#21D4FD]/50 text-[#F4F6FF]'
              : 'bg-[#10172A]/95 border-[#E879F9]/55 text-[#F4F6FF]'
          }`}
          role="status"
          aria-live="polite"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#21D4FD] shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-[#E879F9] shrink-0" />
          )}
          <span className="text-sm">{toast.text}</span>
          <button
            type="button"
            onClick={onDismiss}
            className="ml-2 text-[#A4ABC2] hover:text-[#F4F6FF]"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
