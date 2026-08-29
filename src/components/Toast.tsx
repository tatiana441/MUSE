import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl border ${
              toast.type === 'success'
                ? 'bg-[#15151D]/90 border-[#00e475]/40 text-[#e4e1e7]'
                : toast.type === 'error'
                ? 'bg-[#15151D]/90 border-[#ff4b4b]/40 text-[#ffb4ab]'
                : 'bg-[#15151D]/90 border-[#ff479b]/40 text-[#e4e1e7]'
            }`}
          >
            <div className="flex items-center gap-3">
              {toast.type === 'success' && (
                <div className="w-8 h-8 rounded-full bg-[#00e475]/15 flex items-center justify-center text-[#00e475] shrink-0">
                  <CheckCircle2 size={18} />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-8 h-8 rounded-full bg-[#ff4b4b]/15 flex items-center justify-center text-[#ff4b4b] shrink-0">
                  <AlertCircle size={18} />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-8 h-8 rounded-full bg-[#ff479b]/15 flex items-center justify-center text-[#ff479b] shrink-0">
                  <Info size={18} />
                </div>
              )}
              <p className="text-sm font-medium leading-tight">{toast.text}</p>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-[#e2bdc7]/60 hover:text-white p-1 transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
