"use client";

import { AlertTriangle, Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "../ui/alert-dialog";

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
  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="max-w-md w-[calc(100%-2rem)] rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] p-4 sm:p-6 shadow-2xl space-y-4">
        {/* Horizontal Header: Icon on Left, Text on Right */}
        <div className="flex items-start gap-4 text-left">
          <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-950/60 text-[#EF4444] border border-red-100 dark:border-red-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <AlertDialogTitle className="text-base sm:text-lg font-bold text-[#111111] dark:text-[#F5F5F5] tracking-tight">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs text-[#7A7A7A] dark:text-neutral-400 leading-relaxed">
              {description}
            </AlertDialogDescription>
          </div>
        </div>

        {/* Right-Aligned Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <AlertDialogCancel
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 h-9 rounded-lg text-xs font-semibold text-[#7A7A7A] dark:text-neutral-300 hover:text-[#111111] dark:hover:text-[#F5F5F5] bg-white dark:bg-[#121212] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 border border-[#EFE7DD] dark:border-[#2A2A2A] transition-all cursor-pointer"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onConfirm();
            }}
            disabled={isDeleting}
            className="flex items-center justify-center gap-1.5 px-4.5 h-9 rounded-lg text-xs font-semibold bg-[#EF4444] hover:bg-red-600 text-white shadow-xs border-none transition-all cursor-pointer"
          >
            {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Confirm Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
