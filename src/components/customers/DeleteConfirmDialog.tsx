"use client";

import { AlertTriangle, Loader2 } from "lucide-react";

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  title?: string;
  description?: string;
  isDeleting: boolean;
}

export function DeleteConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete Customer",
  description = "Are you sure you want to delete this customer record? This action cannot be undone.",
  isDeleting,
}: DeleteConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[24px] max-w-sm w-full p-6 shadow-2xl border border-[#EFE7DD] text-center space-y-4 animate-in fade-in duration-200">
        <div className="w-12 h-12 rounded-full bg-red-100 text-[#EF4444] mx-auto flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#111111]">{title}</h3>
          <p className="text-xs text-[#7A7A7A] mt-1">{description}</p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2.5 rounded-[14px] text-xs font-semibold text-[#7A7A7A] hover:bg-[#F8F2E8] transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-xs font-semibold bg-[#EF4444] text-white hover:bg-red-600 disabled:opacity-50 transition-all"
          >
            {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
