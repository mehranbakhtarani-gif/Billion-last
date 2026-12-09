import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, X } from 'lucide-react';

import {
  MODAL_BACKDROP_TRANSITION,
  MODAL_DIALOG_ANIMATE,
  MODAL_DIALOG_EXIT,
  MODAL_DIALOG_INITIAL,
  MODAL_SPRING_TRANSITION,
} from '../../lib/modalMotion';

interface ExitConfirmationModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ExitConfirmationModal: React.FC<ExitConfirmationModalProps> = ({
  open,
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="exit-confirm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_BACKDROP_TRANSITION}
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm no-print"
          onClick={onCancel}
        >
          <motion.div
            key="exit-confirm-dialog"
            initial={MODAL_DIALOG_INITIAL}
            animate={MODAL_DIALOG_ANIMATE}
            exit={MODAL_DIALOG_EXIT}
            transition={MODAL_SPRING_TRANSITION}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            dir="rtl"
          >
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-amber-50/50 dark:bg-amber-950/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/30">
                <LogOut className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                تأیید خروج از برنامه
              </h2>
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-3">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
              آیا مطمئن هستید که می‌خواهید از برنامه خارج شوید؟ تمامی اطلاعات محلی و تراکنش‌های شما امن است.
            </p>
          </div>

          {/* Footer Actions */}
          <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              انصراف (ادامه کار)
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-700 hover:bg-rose-800 shadow-md shadow-rose-700/25 transition-all cursor-pointer"
            >
              بله، خروج از برنامه
            </button>
          </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
