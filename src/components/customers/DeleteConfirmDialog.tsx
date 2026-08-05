"use client";

import { AlertTriangle, Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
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
      <AlertDialogContent className="max-w-sm rounded-xl bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-center p-6 space-y-4">
        <AlertDialogHeader className="items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/60 text-[#EF4444] flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <AlertDialogTitle className="text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs text-[#7A7A7A] dark:text-neutral-400">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-center gap-3 pt-2">
          <AlertDialogCancel
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#7A7A7A] dark:text-neutral-400 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 border border-[#EFE7DD] dark:border-[#2A2A2A] cursor-pointer"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onConfirm();
            }}
            disabled={isDeleting}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-semibold bg-[#EF4444] text-white hover:bg-red-600 border-none cursor-pointer"
          >
            {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Confirm Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
